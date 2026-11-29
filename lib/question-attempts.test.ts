/**
 * 本試験形式の問題単位の記録(`QuestionAttempt`)のユニットテスト(#641)。
 * 仕様は docs/design-exam-format.md の5章「成績」。
 *
 * - 保存(StorageAdapter): 追記・読み出し・破損データ・まとめて置換(失敗時は巻き戻す)
 * - 控え: 往復・形式不正と食い違いは全体を断る・正当な記録は1件も落とさない
 * - 集計: 版番号が一致する記録だけを使う
 * - 習熟(perfect): 本試験形式の正解の条件(通常の出題の挙動は変えない)
 * - SRS: 本試験形式の記録があっても、肢の得点だけで動く(変えない)
 */
import { describe, it, expect, afterEach } from "vitest";
import type { Attempt, Question, QuestionAttempt } from "@/types";
import {
  LocalStorageAdapter,
  PartialRestoreError,
  latestByItem,
  itemKey,
} from "@/lib/storage";
import {
  BackupError,
  parseBackup,
  restoreConfirmMessage,
  parseBackupFile,
  serializeBackup,
} from "@/lib/backup";
import {
  currentAttempts,
  currentQuestionAttempts,
  loadQuestionAttempts,
} from "@/lib/attempts";
import {
  examCorrectLookup,
  topicProgress,
  type ItemResult,
} from "@/lib/progress";
import { buildSummonQueue, type SrsTarget } from "@/lib/srs";

/* ---------- テスト用の部品 ---------- */

function zenshi(id: string, revision?: number): Question {
  return {
    id,
    category: "宅建業法",
    topic: id,
    law: "テスト",
    lesson: [],
    ...(revision === undefined ? {} : { revision }),
    choices: [true, false, true, false].map((correct) => ({
      segments: ["肢"],
      correct,
      reasons: [],
      explanation: "",
    })),
  };
}

const AT = "2026-11-29T00:00:00.000Z";
const SAMPLE_ATTEMPTS: Attempt[] = [
  {
    questionId: "q1",
    choiceIndex: 0,
    pts: 2,
    max: 2,
    answeredAt: "2026-11-29T00:00:00.000Z",
    questionRevision: 1,
  },
];

function attempt(
  questionId: string,
  choiceIndex: number,
  pts: number,
  max: number,
  extra: Partial<Attempt> = {},
): Attempt {
  return {
    questionId,
    choiceIndex,
    pts,
    max,
    answeredAt: AT,
    questionRevision: 1,
    ...extra,
  };
}

function qa(id: string, extra: Partial<QuestionAttempt> = {}): QuestionAttempt {
  return {
    id,
    questionId: "q1",
    format: "single",
    selectedIndex: 0,
    selectedLabel: "1",
    correct: true,
    questionRevision: 1,
    answeredAt: AT,
    ...extra,
  };
}

/** 問題 q1 の全肢が、共通ID `qa1` つきで満点 */
const FULL_EXAM = [
  attempt("q1", 0, 2, 2, { questionAttemptId: "qa1" }),
  attempt("q1", 1, 3, 3, { questionAttemptId: "qa1" }),
  attempt("q1", 2, 2, 2, { questionAttemptId: "qa1" }),
  attempt("q1", 3, 3, 3, { questionAttemptId: "qa1" }),
];

/* ---------- 保存(StorageAdapter) ---------- */

type TestWindow = { localStorage: Pick<Storage, "getItem" | "setItem"> };
const globals = globalThis as { window?: TestWindow };

function fakeLocalStorage(
  store: Map<string, string>,
  failOnKey?: string,
): TestWindow {
  return {
    localStorage: {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        if (k === failOnKey) throw new Error("QuotaExceededError");
        store.set(k, v);
      },
    },
  };
}

afterEach(() => {
  delete globals.window;
});

describe("LocalStorageAdapter — 問題単位の記録", () => {
  const AKEY = "t:attempts";
  const QKEY = "t:question-attempts";
  const FKEY = "t:favorites";

  it("追記した順に、全件を読み出せる(上書きしない)", async () => {
    globals.window = fakeLocalStorage(new Map());
    const s = new LocalStorageAdapter(AKEY, FKEY, QKEY);
    expect(await s.getQuestionAttempts()).toEqual([]);
    await s.saveQuestionAttempt(qa("a"));
    await s.saveQuestionAttempt(qa("b", { correct: false }));
    expect((await s.getQuestionAttempts()).map((x) => x.id)).toEqual(["a", "b"]);
  });

  it("肢の記録(getAttempts)とは別に保存される", async () => {
    globals.window = fakeLocalStorage(new Map());
    const s = new LocalStorageAdapter(AKEY, FKEY, QKEY);
    await s.saveAttempt(attempt("q1", 0, 2, 2));
    await s.saveQuestionAttempt(qa("a"));
    expect(await s.getAttempts()).toHaveLength(1);
    expect(await s.getQuestionAttempts()).toHaveLength(1);
  });

  it("壊れた保存データは空として扱い、次の保存で復旧する", async () => {
    const store = new Map<string, string>([[QKEY, "{not json"]]);
    globals.window = fakeLocalStorage(store);
    const s = new LocalStorageAdapter(AKEY, FKEY, QKEY);
    expect(await s.getQuestionAttempts()).toEqual([]);
    await s.saveQuestionAttempt(qa("a"));
    expect(await s.getQuestionAttempts()).toHaveLength(1);
  });

  it("保存に失敗したら、握りつぶさず reject する", async () => {
    globals.window = fakeLocalStorage(new Map(), QKEY);
    const s = new LocalStorageAdapter(AKEY, FKEY, QKEY);
    await expect(s.saveQuestionAttempt(qa("a"))).rejects.toThrow();
  });

  it("SSR(window 不在)では、読みは空・追記は no-op", async () => {
    const s = new LocalStorageAdapter(AKEY, FKEY, QKEY);
    expect(await s.getQuestionAttempts()).toEqual([]);
    await expect(s.saveQuestionAttempt(qa("a"))).resolves.toBeUndefined();
  });

  describe("保存データの検証(読み込み)", () => {
    it("壊れた要素(null・型の違うもの)は取り除き、正しい記録を元の順序で返す", async () => {
      const store = new Map<string, string>([
        [
          QKEY,
          JSON.stringify([
            qa("a"),
            null,
            "x",
            { ...qa("bad"), correct: "yes" },
            { ...qa("bad2"), format: "multi" },
            qa("b"),
          ]),
        ],
      ]);
      globals.window = fakeLocalStorage(store);
      const s = new LocalStorageAdapter(AKEY, FKEY, QKEY);
      expect((await s.getQuestionAttempts()).map((x) => x.id)).toEqual(["a", "b"]);
    });

    it("壊れた要素があっても、集計(currentQuestionAttempts)が例外を投げない", async () => {
      const store = new Map<string, string>([
        [QKEY, JSON.stringify([null, qa("a"), 1])],
      ]);
      globals.window = fakeLocalStorage(store);
      const s = new LocalStorageAdapter(AKEY, FKEY, QKEY);
      const loaded = await loadQuestionAttempts(s, [zenshi("q1")]);
      expect(loaded.current.map((x) => x.id)).toEqual(["a"]);
    });

    it("配列でない保存データは空として扱う", async () => {
      globals.window = fakeLocalStorage(new Map([[QKEY, '{"a":1}']]));
      const s = new LocalStorageAdapter(AKEY, FKEY, QKEY);
      expect(await s.getQuestionAttempts()).toEqual([]);
    });
  });

  describe("replaceHistory — まとめて置き換える", () => {
    it("肢の記録と問題単位の記録の両方を置き換える", async () => {
      globals.window = fakeLocalStorage(new Map());
      const s = new LocalStorageAdapter(AKEY, FKEY, QKEY);
      await s.saveAttempt(attempt("q9", 0, 1, 2));
      await s.saveQuestionAttempt(qa("old"));
      await s.replaceHistory(FULL_EXAM, [qa("qa1")]);
      expect(await s.getAttempts()).toEqual(FULL_EXAM);
      expect((await s.getQuestionAttempts()).map((x) => x.id)).toEqual(["qa1"]);
    });

    it("問題単位の記録が null なら、今の問題単位の記録に触れない", async () => {
      globals.window = fakeLocalStorage(new Map());
      const s = new LocalStorageAdapter(AKEY, FKEY, QKEY);
      await s.saveQuestionAttempt(qa("keep"));
      await s.replaceHistory([attempt("q1", 0, 2, 2)], null);
      expect(await s.getAttempts()).toHaveLength(1);
      expect((await s.getQuestionAttempts()).map((x) => x.id)).toEqual(["keep"]);
    });

    it("空配列なら、問題単位の記録を空に置き換える", async () => {
      globals.window = fakeLocalStorage(new Map());
      const s = new LocalStorageAdapter(AKEY, FKEY, QKEY);
      await s.saveQuestionAttempt(qa("old"));
      await s.replaceHistory([], []);
      expect(await s.getQuestionAttempts()).toEqual([]);
    });

    it("問題単位の記録の書き込みに失敗したら、肢の記録を元に戻して reject する", async () => {
      const store = new Map<string, string>();
      globals.window = fakeLocalStorage(store);
      const before = new LocalStorageAdapter(AKEY, FKEY, QKEY);
      await before.saveAttempt(attempt("q9", 0, 1, 2));
      // 問題単位の記録だけが書けない環境にする
      globals.window = fakeLocalStorage(store, QKEY);
      const s = new LocalStorageAdapter(AKEY, FKEY, QKEY);
      await expect(s.replaceHistory(FULL_EXAM, [qa("qa1")])).rejects.toThrow(
        "QuotaExceededError",
      );
      const after = (await s.getAttempts()).map((a) => a.questionId);
      expect(after).toEqual(["q9"]);
    });

    it("巻き戻しにも失敗したら、どこまで書けたかを伝える例外を投げる(元のエラーは cause)", async () => {
      const store = new Map<string, string>();
      globals.window = fakeLocalStorage(store);
      const before = new LocalStorageAdapter(AKEY, FKEY, QKEY);
      await before.saveAttempt(attempt("q9", 0, 1, 2));
      // 肢の記録は1回目(置換)だけ書ける。問題単位の記録と、肢の記録の巻き戻しは書けない
      let attemptWrites = 0;
      globals.window = {
        localStorage: {
          getItem: (k: string) => store.get(k) ?? null,
          setItem: (k: string, v: string) => {
            if (k === QKEY) throw new Error("QuotaExceededError");
            if (k === AKEY && ++attemptWrites >= 2) throw new Error("rollback failed");
            store.set(k, v);
          },
        },
      };
      const s = new LocalStorageAdapter(AKEY, FKEY, QKEY);
      const err = await s
        .replaceHistory(FULL_EXAM, [qa("qa1")])
        .catch((e: unknown) => e);
      expect(err).toBeInstanceOf(PartialRestoreError);
      const partial = err as PartialRestoreError;
      expect(partial.message).toContain("成績は控えの内容に置き換わりました");
      expect(partial.message).toContain("置き換わっていません");
      expect((partial.cause as Error).message).toBe("QuotaExceededError");
      // 肢の記録は置き換わったまま、問題単位の記録は元のまま(書けていない)
      expect((await s.getAttempts()).map((a) => a.questionId)).toEqual(
        FULL_EXAM.map((a) => a.questionId),
      );
      expect(await s.getQuestionAttempts()).toEqual([]);
    });

    it("巻き戻しに成功したときは、元の例外をそのまま投げる(中途半端な状態の例外にしない)", async () => {
      globals.window = fakeLocalStorage(new Map(), QKEY);
      const s = new LocalStorageAdapter(AKEY, FKEY, QKEY);
      const err = await s
        .replaceHistory(FULL_EXAM, [qa("qa1")])
        .catch((e: unknown) => e);
      expect(err).not.toBeInstanceOf(PartialRestoreError);
      expect((err as Error).message).toBe("QuotaExceededError");
    });
  });
});

/* ---------- 控え(バックアップ) ---------- */

describe("控え — 問題単位の記録の保存・復元", () => {
  it("肢の記録(共通IDつき)と問題単位の記録が、欠落なく往復する", () => {
    const qas = [qa("qa1"), qa("qa2", { correct: false })];
    const restored = parseBackupFile(
      serializeBackup(FULL_EXAM, new Date(), undefined, qas),
    );
    expect(restored.attempts).toEqual(FULL_EXAM);
    expect(restored.questionAttempts).toEqual(qas);
  });

  it("問題単位の記録を持たない控え(旧い控え)は、null として読める", () => {
    const restored = parseBackupFile(serializeBackup([attempt("q1", 0, 2, 2)]));
    expect(restored.questionAttempts).toBeNull();
  });

  it("空配列は、null とは区別して返る(置換する意味になる)", () => {
    const restored = parseBackupFile(
      serializeBackup([], new Date(), undefined, []),
    );
    expect(restored.questionAttempts).toEqual([]);
  });

  describe("正当な記録は、1件も落とさない", () => {
    it("共通IDを持たない肢の記録(通常の出題・calc・spot)は、そのまま取り込む", () => {
      const plain = [attempt("q1", 0, 2, 2), attempt("q2", 1, 0, 3)];
      const r = parseBackupFile(
        serializeBackup(plain, new Date(), undefined, [qa("qa1")]),
      );
      expect(r.attempts).toEqual(plain);
    });

    it("肢の記録がない問題単位の記録(①のあとで中断)も取り込む", () => {
      const r = parseBackupFile(
        serializeBackup([], new Date(), undefined, [qa("qa1")]),
      );
      expect(r.questionAttempts).toEqual([qa("qa1")]);
    });

    it("対応する問題単位の記録がない、共通IDつきの肢の記録(保存失敗など)も取り込む", () => {
      const r = parseBackupFile(serializeBackup(FULL_EXAM, new Date(), undefined, []));
      expect(r.attempts).toEqual(FULL_EXAM);
    });

    it("現在の問題データにない問題ID・版の記録も、拒否しない", () => {
      const r = parseBackupFile(
        serializeBackup(
          [attempt("gone", 0, 2, 2, { questionAttemptId: "x", questionRevision: 7 })],
          new Date(),
          undefined,
          [qa("x", { questionId: "gone", questionRevision: 7 })],
        ),
      );
      expect(r.attempts).toHaveLength(1);
      expect(r.questionAttempts).toHaveLength(1);
    });

    it("同じ共通IDを、1問の複数の肢が持つのは正当(4肢ぶん)", () => {
      expect(() =>
        parseBackup(serializeBackup(FULL_EXAM, new Date(), undefined, [qa("qa1")])),
      ).not.toThrow();
    });
  });

  describe("形式が不正な記録がある控えは、全体を断る", () => {
    const withQa = (bad: unknown) =>
      JSON.stringify({
        schema: "isshi-nyukon:attempts:v2",
        exportedAt: AT,
        attempts: [],
        questionAttempts: [bad],
      });

    it.each([
      ["id が文字列でない", { ...qa("a"), id: 1 }],
      ["id が空", { ...qa("a"), id: "" }],
      ["format が3種でない", { ...qa("a"), format: "multi" }],
      ["selectedIndex が整数でない", { ...qa("a"), selectedIndex: 1.5 }],
      ["selectedIndex が負", { ...qa("a"), selectedIndex: -1 }],
      ["correct が真偽値でない", { ...qa("a"), correct: "yes" }],
      ["questionRevision が0", { ...qa("a"), questionRevision: 0 }],
      ["questionRevision が無い", { ...qa("a"), questionRevision: undefined }],
      ["answeredAt が日時でない", { ...qa("a"), answeredAt: "いつか" }],
      ["オブジェクトでない", "qa"],
    ])("%s", (_name, bad) => {
      expect(() => parseBackupFile(withQa(bad))).toThrow(BackupError);
    });

    it("questionAttempts が配列でない", () => {
      const json = JSON.stringify({
        schema: "isshi-nyukon:attempts:v2",
        exportedAt: AT,
        attempts: [],
        questionAttempts: {},
      });
      expect(() => parseBackupFile(json)).toThrow(BackupError);
    });

    it("IDが重複した問題単位の記録がある", () => {
      const json = serializeBackup([], new Date(), undefined, [qa("a"), qa("a")]);
      expect(() => parseBackupFile(json)).toThrow(BackupError);
    });

    it("肢の記録の共通IDが、空文字・文字列でない", () => {
      for (const bad of ["", 1, null]) {
        const json = JSON.stringify({
          schema: "isshi-nyukon:attempts:v2",
          exportedAt: AT,
          attempts: [{ ...attempt("q1", 0, 2, 2), questionAttemptId: bad }],
        });
        expect(() => parseBackupFile(json)).toThrow(BackupError);
      }
    });
  });

  describe("共通IDで結ばれた記録が食い違う控えは、全体を断る", () => {
    it("questionId が違う", () => {
      const json = serializeBackup(
        [attempt("q1", 0, 2, 2, { questionAttemptId: "qa1" })],
        new Date(),
        undefined,
        [qa("qa1", { questionId: "q2" })],
      );
      expect(() => parseBackupFile(json)).toThrow(BackupError);
    });

    it("questionRevision が違う", () => {
      const json = serializeBackup(
        [attempt("q1", 0, 2, 2, { questionAttemptId: "qa1" })],
        new Date(),
        undefined,
        [qa("qa1", { questionRevision: 2 })],
      );
      expect(() => parseBackupFile(json)).toThrow(BackupError);
    });

    it("4肢のうち1つだけ食い違っていても、全体を断る", () => {
      const attempts = FULL_EXAM.map((a, i) =>
        i === 2 ? { ...a, questionId: "q2" } : a,
      );
      const json = serializeBackup(attempts, new Date(), undefined, [qa("qa1")]);
      expect(() => parseBackupFile(json)).toThrow(BackupError);
    });
  });
});

/* ---------- 集計: 版番号が一致する記録だけ ---------- */

describe("currentQuestionAttempts — 版番号が一致する記録だけを使う", () => {
  const questions = [zenshi("q1"), zenshi("q2", 3)];

  it("版が一致する記録だけを残す(順序は保つ)", () => {
    const list = [
      qa("a", { questionId: "q1", questionRevision: 1 }),
      qa("b", { questionId: "q2", questionRevision: 3 }),
      qa("c", { questionId: "q2", questionRevision: 2 }), // 直す前の版
      qa("d", { questionId: "q1", questionRevision: 2 }), // 古い版を表示して回答
    ];
    expect(currentQuestionAttempts(list, questions).map((x) => x.id)).toEqual([
      "a",
      "b",
    ]);
  });

  it("revision 省略の問題は 1 として照合する", () => {
    expect(
      currentQuestionAttempts([qa("a", { questionRevision: 1 })], [zenshi("q1")]),
    ).toHaveLength(1);
  });

  it("現在の問題データにない問題IDの記録は使わない", () => {
    expect(
      currentQuestionAttempts([qa("a", { questionId: "gone" })], questions),
    ).toEqual([]);
  });

  it("全肢判定でない問題の記録は使わない", () => {
    const calc: Question = { ...zenshi("c1"), type: "calc" };
    expect(
      currentQuestionAttempts([qa("a", { questionId: "c1" })], [calc]),
    ).toEqual([]);
  });

  it("履歴は消さない(入力を変えない)", () => {
    const list = [qa("a", { questionRevision: 9 })];
    currentQuestionAttempts(list, questions);
    expect(list).toHaveLength(1);
  });

  it("loadQuestionAttempts は、全件と集計に使う記録を返す", async () => {
    const all = [qa("a"), qa("b", { questionRevision: 9 })];
    const loaded = await loadQuestionAttempts(
      { getQuestionAttempts: async () => all },
      questions,
    );
    expect(loaded.all).toHaveLength(2);
    expect(loaded.current.map((x) => x.id)).toEqual(["a"]);
  });

  it("共通IDを持つ肢の記録は、これまでどおり肢の版で絞られる(挙動を変えない)", () => {
    const attempts = [
      attempt("q1", 0, 2, 2, { questionAttemptId: "qa1" }),
      attempt("q1", 1, 3, 3, { questionAttemptId: "qa1", questionRevision: 2 }),
    ];
    // 現在の版(revision 1)の記録が残り、古い版(revision 2)の記録が除かれる
    expect(currentAttempts(attempts, questions)).toEqual([attempts[0]]);
  });
});

/* ---------- 習熟(perfect)の判定 ---------- */

describe("topicProgress — 習熟の条件に、本試験形式の正解を足す", () => {
  const q = zenshi("q1");

  /** 肢ごとの最新結果を、Attempt の並びから作る(latestByItem と同じ作り) */
  const progress = (attempts: Attempt[], qas: QuestionAttempt[] | undefined) => {
    const latest = latestByItem(attempts);
    return topicProgress(
      q,
      (ci) => latest.get(itemKey("q1", ci)) as ItemResult | undefined,
      qas ? examCorrectLookup(qas) : undefined,
    );
  };

  const plain = (pts: number[]): Attempt[] =>
    pts.map((p, ci) => attempt("q1", ci, p, ci % 2 === 0 ? 2 : 3));

  describe("通常の出題(共通IDなし)は、これまでの条件のまま", () => {
    it("全肢が満点なら、本試験形式の記録がなくても習熟", () => {
      expect(progress(plain([2, 3, 2, 3]), undefined).level).toBe(2);
      expect(progress(plain([2, 3, 2, 3]), []).level).toBe(2);
    });

    it("1肢でも失点なら、学習中", () => {
      expect(progress(plain([2, 0, 2, 3]), undefined).level).toBe(1);
    });

    it("未挑戦は未着手", () => {
      expect(progress([], undefined).level).toBe(0);
    });

    it("同じ問題に、無関係な本試験形式の不正解の記録があっても影響しない", () => {
      expect(progress(plain([2, 3, 2, 3]), [qa("other", { correct: false })]).level).toBe(2);
    });
  });

  describe("本試験形式の回答(共通IDあり)", () => {
    it("全肢が満点で、本試験として正解なら習熟", () => {
      expect(progress(FULL_EXAM, [qa("qa1", { correct: true })]).level).toBe(2);
    });

    it("全肢が満点でも、本試験として不正解なら習熟にしない", () => {
      expect(progress(FULL_EXAM, [qa("qa1", { correct: false })]).level).toBe(1);
    });

    it("全肢が満点でも、対応する問題単位の記録がなければ習熟にしない(保存失敗など)", () => {
      expect(progress(FULL_EXAM, []).level).toBe(1);
    });

    it("共通IDがあるのに、照合する関数が渡されなければ習熟にしない(fail-closed)", () => {
      expect(progress(FULL_EXAM, undefined).level).toBe(1);
    });

    it("本試験として正解でも、全肢が満点でなければ習熟にしない", () => {
      const attempts = FULL_EXAM.map((a, i) => (i === 1 ? { ...a, pts: 0 } : a));
      expect(progress(attempts, [qa("qa1", { correct: true })]).level).toBe(1);
    });

    it("肢ごとの得点・満点の数は、本試験形式の正解の影響を受けない", () => {
      const p = progress(FULL_EXAM, [qa("qa1", { correct: false })]);
      expect(p.perfect).toBe(4);
      expect(p.weak).toBe(0);
      expect(p.pts).toBe(10);
    });
  });

  describe("通常の復習で、共通IDを失った肢が混ざるとき", () => {
    /** 1肢(ci=1)だけが、あとから通常の出題で回答し直された */
    const reviewed = FULL_EXAM.map((a, i) =>
      i === 1 ? attempt("q1", 1, 3, 3, { answeredAt: "2026-11-30T00:00:00.000Z" }) : a,
    );

    it("残りの肢の共通IDが正解なら、習熟のまま(復習で取り消されない)", () => {
      expect(progress(reviewed, [qa("qa1", { correct: true })]).level).toBe(2);
    });

    it("残りの肢の共通IDが不正解なら、習熟にしない(1肢だけ回答し直しても戻らない)", () => {
      expect(progress(reviewed, [qa("qa1", { correct: false })]).level).toBe(1);
    });

    it("4肢すべてが共通IDを失ったら、これまでの条件(満点)で判定する", () => {
      const all = FULL_EXAM.map((a, i) =>
        attempt("q1", i, a.pts, a.max, { answeredAt: "2026-11-30T00:00:00.000Z" }),
      );
      expect(progress(all, [qa("qa1", { correct: false })]).level).toBe(2);
    });
  });

  describe("異なる共通IDが混在するとき", () => {
    const mixed = [
      attempt("q1", 0, 2, 2, { questionAttemptId: "qa1" }),
      attempt("q1", 1, 3, 3, { questionAttemptId: "qa1" }),
      attempt("q1", 2, 2, 2, { questionAttemptId: "qa2" }),
      attempt("q1", 3, 3, 3, { questionAttemptId: "qa2" }),
    ];

    it("すべて正解なら習熟", () => {
      expect(
        progress(mixed, [qa("qa1"), qa("qa2")]).level,
      ).toBe(2);
    });

    it("1つでも不正解なら習熟にしない", () => {
      expect(
        progress(mixed, [qa("qa1"), qa("qa2", { correct: false })]).level,
      ).toBe(1);
    });

    it("1つでも記録がなければ習熟にしない", () => {
      expect(progress(mixed, [qa("qa1")]).level).toBe(1);
    });
  });

  describe("版が合わず集計から外れた問題単位の記録", () => {
    it("currentQuestionAttempts を通すと、版違いの正解では習熟にならない", () => {
      const stale = [qa("qa1", { correct: true, questionRevision: 2 })];
      const current = currentQuestionAttempts(stale, [zenshi("q1")]);
      expect(progress(FULL_EXAM, current).level).toBe(1);
    });
  });
});

/* ---------- SRS は変えない ---------- */

describe("SRS(召喚状)— 本試験形式の記録の影響を受けない", () => {
  const targets: SrsTarget[] = [{ questionId: "q1", choiceIndex: 0 }];
  const now = new Date("2026-11-29T00:00:00.000Z");

  it("共通IDの有無にかかわらず、肢の得点だけで状態(間隔・期限)が決まる", () => {
    const at = "2026-11-27T00:00:00.000Z";
    const plain = [attempt("q1", 0, 2, 2, { answeredAt: at })];
    const exam = [
      attempt("q1", 0, 2, 2, { answeredAt: at, questionAttemptId: "qa1" }),
    ];
    expect(buildSummonQueue(targets, exam, now)).toEqual(
      buildSummonQueue(targets, plain, now),
    );
  });

  it("本試験形式を外した回答でも、肢が満点なら間隔を2倍にする(失点扱いにしない)", () => {
    const exam = [
      attempt("q1", 0, 2, 2, {
        answeredAt: "2026-11-25T00:00:00.000Z",
        questionAttemptId: "qa1",
      }),
      attempt("q1", 0, 2, 2, {
        answeredAt: "2026-11-27T00:00:00.000Z",
        questionAttemptId: "qa2",
      }),
    ];
    const [state] = buildSummonQueue(targets, exam, now);
    expect(state.intervalDays).toBe(4);
    expect(state.bucket).not.toBe("weak");
  });
});

describe("restoreConfirmMessage — 復元の確認の文言", () => {
  const contents = (
    attempts: Attempt[],
    favorites: string[] | null,
    questionAttempts: QuestionAttempt[] | null,
  ) => ({ attempts, favorites, questionAttempts });

  it("問題単位の記録だけの控えでも、その件数と、置き換わることを書く", () => {
    const m = restoreConfirmMessage(contents([], null, [qa("a"), qa("b")]), 0);
    expect(m).toContain("成績0件・本試験形式の記録2件");
    expect(m).toContain("成績と本試験形式の記録は失われます");
  });

  it("空配列でも、端末の記録が空に置き換わることを書く", () => {
    const m = restoreConfirmMessage(contents([], [], []), 5);
    expect(m).toContain("本試験形式の記録0件");
    expect(m).toContain("成績、お気に入りと本試験形式の記録は失われます");
    expect(m).not.toContain("そのまま残ります");
  });

  it("旧い控え(本試験形式の記録なし)で、端末に記録があれば、そのまま残ると書く", () => {
    const m = restoreConfirmMessage(contents(SAMPLE_ATTEMPTS, [], null), 3);
    expect(m).toContain("成績とお気に入りは失われます");
    expect(m).toContain("この控えに本試験形式の記録は含まれないため、そのまま残ります");
  });

  it("旧い控えで、端末に本試験形式の記録がなければ、本試験形式には触れない", () => {
    const m = restoreConfirmMessage(contents(SAMPLE_ATTEMPTS, [], null), 0);
    expect(m).not.toContain("本試験形式");
  });

  it("お気に入りも本試験形式の記録も含まない控えは、両方が残ると書く", () => {
    const m = restoreConfirmMessage(contents(SAMPLE_ATTEMPTS, null, null), 2);
    expect(m).toContain("成績1件");
    expect(m).toContain("成績は失われます");
    expect(m).toContain("この控えにお気に入りと本試験形式の記録は含まれないため、そのまま残ります");
  });

  it("3つとも含む控えは、残るものがない", () => {
    const m = restoreConfirmMessage(
      contents(SAMPLE_ATTEMPTS, ["q1-0"], [qa("a")]),
      9,
    );
    expect(m).toContain("成績1件・お気に入り1肢・本試験形式の記録1件");
    expect(m).not.toContain("そのまま残ります");
  });
});
