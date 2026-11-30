import { describe, expect, it } from "vitest";
import type { Category, Question } from "@/types";
import { QUESTIONS } from "@/data/questions";
import {
  availableFormats,
  buildExamQuestion,
  chooseExamFormat,
  impliedAnswerIndex,
  jstDateKey,
  type ExamFormat,
} from "./exam-format";

/** ○の数を指定した合成問題。○は先頭から k 個(pattern で位置を指定もできる) */
function fake(
  id: string,
  correctCount: number,
  category: Category = "宅建業法",
  pattern?: boolean[],
): Question {
  const flags = pattern ?? [0, 1, 2, 3].map((i) => i < correctCount);
  return {
    id,
    category,
    topic: "テスト論点",
    law: "テスト",
    lesson: [],
    choices: flags.map((correct) => ({
      segments: ["a"],
      correct,
      reasons: [],
      explanation: "",
    })),
  };
}

/** ○の位置の全パターン(4肢) */
function patterns(count: number): boolean[][] {
  const out: boolean[][] = [];
  for (let mask = 0; mask < 16; mask++) {
    const flags = [0, 1, 2, 3].map((i) => (mask & (1 << i)) !== 0);
    if (flags.filter(Boolean).length === count) out.push(flags);
  }
  return out;
}

const DATE = "2026-11-28";

describe("availableFormats(形式の適用条件)", () => {
  it.each([
    [0, ["count"]],
    [1, ["single", "count"]],
    [2, ["combo", "count"]],
    [3, ["single", "count"]],
    [4, ["count"]],
  ])("○%i つ → %j", (n, expected) => {
    expect([...availableFormats(n)].sort()).toEqual([...(expected as string[])].sort());
  });

  it("範囲外は何も返さない", () => {
    expect(availableFormats(5)).toEqual([]);
    expect(availableFormats(-1)).toEqual([]);
  });
});

describe("buildExamQuestion: どの形式でも正解が1つに決まる", () => {
  for (let n = 0; n <= 4; n++) {
    for (const flags of patterns(n)) {
      for (const format of availableFormats(n)) {
        it(`○${n} ${flags.map((b) => (b ? "○" : "×")).join("")} / ${format}`, () => {
          const q = fake("qx", n, "宅建業法", flags);
          const e = buildExamQuestion(q, DATE, format);
          expect(e.format).toBe(format);
          expect(e.options).toHaveLength(4);
          expect(e.answerIndex).toBeGreaterThanOrEqual(0);

          // 選択肢の重複がない
          expect(new Set(e.options.map((o) => o.label)).size).toBe(4);

          // 各選択肢を問題文に当てはめて、正しい選択肢がちょうど1つになる
          const truth = e.ask === "correct";
          const matching = e.options.flatMap((o, i) => {
            if (format === "count") return o.count === n ? [i] : [];
            const all = o.choiceIndices.every((ci) => q.choices![ci].correct === truth);
            // 組合せは、指した肢が全部「問いの向き」に当てはまり、かつ2肢とも
            // 該当する(正解の組は、該当する肢の全部)
            const targetCount = q.choices!.filter((c) => c.correct === truth).length;
            return all && o.choiceIndices.length === targetCount ? [i] : [];
          });
          expect(matching).toEqual([e.answerIndex]);
        });
      }
    }
  }
});

describe("問い文", () => {
  it("単一選択: ○1つは「正しいもの」、○3つは「誤っているもの」", () => {
    expect(buildExamQuestion(fake("a", 1), DATE, "single").stem).toBe(
      "テスト論点に関する次の記述のうち、正しいものはどれか。",
    );
    expect(buildExamQuestion(fake("a", 3), DATE, "single").stem).toBe(
      "テスト論点に関する次の記述のうち、誤っているものはどれか。",
    );
  });

  it("個数: 「正しいものはいくつあるか。」", () => {
    for (let n = 0; n <= 4; n++) {
      expect(buildExamQuestion(fake("a", n), DATE, "count").stem).toBe(
        "テスト論点に関する次の記述のうち、正しいものはいくつあるか。",
      );
    }
  });

  it("組合せ: 正しい/誤っているのどちらも、問題IDで決まる", () => {
    const asks = new Set<string>();
    for (let i = 0; i < 40; i++) {
      const e = buildExamQuestion(fake(`q${i}`, 2), DATE, "combo");
      asks.add(e.ask);
      expect(e.stem).toBe(
        `テスト論点に関する次の記述のうち、${e.ask === "correct" ? "正しい" : "誤っている"}ものの組合せはどれか。`,
      );
    }
    expect(asks).toEqual(new Set(["correct", "wrong"]));
  });
});

describe("個数の選択肢", () => {
  const labels = (n: number, id = "q1") =>
    buildExamQuestion(fake(id, n), DATE, "count").options.map((o) => o.label);

  it("○0 →「一つ・二つ・三つ・なし」", () => {
    expect(labels(0)).toEqual(["一つ", "二つ", "三つ", "なし"]);
  });

  it("○4 →「一つ・二つ・三つ・四つ」", () => {
    expect(labels(4)).toEqual(["一つ", "二つ", "三つ", "四つ"]);
  });

  it("○1〜3 は、問題IDで2通りのどちらかに決まり、正解が入る", () => {
    for (const n of [1, 2, 3]) {
      const seen = new Set<string>();
      for (let i = 0; i < 60; i++) {
        const e = buildExamQuestion(fake(`q${i}`, n), DATE, "count");
        seen.add(e.options[3].label);
        expect(e.options[e.answerIndex].count).toBe(n);
      }
      expect(seen).toEqual(new Set(["四つ", "なし"]));
    }
  });

  it("「なし」の選択肢は個数 0、答えは○の数から導く", () => {
    const e = buildExamQuestion(fake("q1", 0), DATE, "count");
    expect(e.options[e.answerIndex]).toMatchObject({ label: "なし", count: 0 });
  });
});

describe("組合せの選択肢", () => {
  it("並びは問題IDで固定され、日付に依らない", () => {
    const q = fake("q9", 2);
    const a = buildExamQuestion(q, "2026-11-28", "combo");
    const b = buildExamQuestion(q, "2027-01-05", "combo");
    expect(a).toEqual(b);
  });

  it("正解を含む4通りで、並びは ア・イ → ウ・エ の順", () => {
    const e = buildExamQuestion(fake("q9", 2), DATE, "combo");
    const order = ["ア・イ", "ア・ウ", "ア・エ", "イ・ウ", "イ・エ", "ウ・エ"];
    const idx = e.options.map((o) => order.indexOf(o.label));
    expect(idx).toEqual([...idx].sort((x, y) => x - y));
  });
});

describe("決定性", () => {
  it("同じ問題ID・同じ日なら、形式・選択肢の並びが毎回同じ", () => {
    for (const n of [0, 1, 2, 3, 4]) {
      const q = fake(`q${n}`, n);
      expect(buildExamQuestion(q, DATE)).toEqual(buildExamQuestion(q, DATE));
    }
  });

  it("使える形式が1つなら、日付に依らずそれを出す", () => {
    for (const date of ["2026-11-28", "2026-11-29", "2027-03-01"]) {
      expect(chooseExamFormat(fake("q1", 0), date)).toBe("count");
      expect(chooseExamFormat(fake("q1", 4), date)).toBe("count");
    }
  });

  it("日付が変わると、使える形式が複数ある問題では形式が変わりうる", () => {
    const seen = new Set<ExamFormat>();
    for (let d = 1; d <= 28; d++) {
      const date = `2027-01-${String(d).padStart(2, "0")}`;
      seen.add(chooseExamFormat(fake("q1", 1), date));
    }
    expect(seen).toEqual(new Set(["single", "count"]));
  });
});

describe("分野ごとの重み(使える形式の中だけで比べる)", () => {
  /** 多数の問題ID・日付で選んで、形式の割合を数える */
  function ratios(category: Category, correctCount: number): Record<string, number> {
    const counts: Record<string, number> = {};
    const N = 6000;
    for (let i = 0; i < N; i++) {
      const f = chooseExamFormat(fake(`q${i}`, correctCount, category), `2027-0${1 + (i % 9)}-15`);
      counts[f] = (counts[f] ?? 0) + 1 / N;
    }
    return counts;
  }

  it("宅建業法 ○1(単一選択:個数 = 7:9)", () => {
    const r = ratios("宅建業法", 1);
    expect(r.single).toBeCloseTo(7 / 16, 1);
    expect(r.count).toBeCloseTo(9 / 16, 1);
    expect(r.combo).toBeUndefined();
  });

  it("宅建業法 ○2(個数:組合せ = 9:4)", () => {
    const r = ratios("宅建業法", 2);
    expect(r.count).toBeCloseTo(9 / 13, 1);
    expect(r.combo).toBeCloseTo(4 / 13, 1);
  });

  it("権利関係 ○3(単一選択:個数 = 12:1)", () => {
    const r = ratios("権利関係(民法)", 3);
    expect(r.single).toBeCloseTo(12 / 13, 1);
  });

  it("権利関係 ○2(個数:組合せ = 1:1)", () => {
    const r = ratios("権利関係(民法)", 2);
    expect(r.count).toBeCloseTo(0.5, 1);
    expect(r.combo).toBeCloseTo(0.5, 1);
  });

  it.each(["法令上の制限", "税・その他"] as const)("%s ○1(単一選択:個数 = 16:1)", (c) => {
    const r = ratios(c, 1);
    expect(r.single).toBeCloseTo(16 / 17, 1);
  });
});

describe("エラーと対象外", () => {
  it("4肢でない問題は例外にする", () => {
    const q = fake("q1", 1);
    q.choices = q.choices!.slice(0, 3);
    expect(() => buildExamQuestion(q, DATE)).toThrow(/4肢/);
  });

  it("zenshi でない問題は例外にする", () => {
    const q = { ...fake("q1", 1), type: "calc" as const };
    expect(() => buildExamQuestion(q, DATE)).toThrow(/zenshi/);
  });

  it("使えない形式を指定したら例外にする", () => {
    expect(() => buildExamQuestion(fake("q1", 2), DATE, "single")).toThrow();
    expect(() => buildExamQuestion(fake("q1", 1), DATE, "combo")).toThrow();
  });
});

describe("見出しの配列は呼び出し側から共有されない", () => {
  it.each([
    ["single", 1, ["1", "2", "3", "4"]],
    ["combo", 2, ["ア", "イ", "ウ", "エ"]],
    ["count", 1, ["ア", "イ", "ウ", "エ"]],
  ] as const)("%s: statementLabels を書き換えても、次の変換結果に影響しない", (format, n, expected) => {
    const first = buildExamQuestion(fake("q1", n), DATE, format);
    first.statementLabels.reverse();
    first.statementLabels.push("x");
    const second = buildExamQuestion(fake("q1", n), DATE, format);
    expect(second.statementLabels).toEqual(expected);
  });
});

describe("jstDateKey", () => {
  it("UTC の日付ではなく JST の日付を返す", () => {
    expect(jstDateKey(new Date("2026-11-28T15:00:00Z"))).toBe("2026-11-29");
    expect(jstDateKey(new Date("2026-11-28T14:59:00Z"))).toBe("2026-11-28");
  });
});

describe("実データ: 全 zenshi 問題を変換できる", () => {
  const zenshi = QUESTIONS.filter((q) => (q.type ?? "zenshi") === "zenshi");

  it("zenshi 問題がすべて4肢である", () => {
    const bad = zenshi.filter((q) => q.choices?.length !== 4).map((q) => q.id);
    expect(bad).toEqual([]);
  });

  it("全問で、使える形式すべてが例外なく変換できる", () => {
    for (const q of zenshi) {
      const n = q.choices!.filter((c) => c.correct).length;
      for (const f of availableFormats(n)) {
        const e = buildExamQuestion(q, DATE, f);
        expect(e.options[e.answerIndex]).toBeDefined();
      }
      expect(() => buildExamQuestion(q, DATE)).not.toThrow();
    }
  });
});

describe("impliedAnswerIndex(②の判定から、①でそう答えるはずの選択肢)", () => {
  /** 指定した形式・○の位置で、問題と変換結果を作る */
  function exam(flags: boolean[], format: ExamFormat) {
    const q = fake("qx", flags.filter(Boolean).length, "宅建業法", flags);
    return buildExamQuestion(q, DATE, format);
  }
  /** 正しく判定したときの判定(=問題の○×そのまま) */
  const truth = (flags: boolean[]) => flags;

  it("単一選択(○1つ): 正しく判定すれば、正解の選択肢になる", () => {
    for (const flags of patterns(1)) {
      const e = exam(flags, "single");
      expect(impliedAnswerIndex(e, truth(flags))).toBe(e.answerIndex);
    }
  });

  it("単一選択(○3つ=誤っているもの): 正しく判定すれば、正解の選択肢になる", () => {
    for (const flags of patterns(3)) {
      const e = exam(flags, "single");
      expect(e.ask).toBe("wrong");
      expect(impliedAnswerIndex(e, truth(flags))).toBe(e.answerIndex);
    }
  });

  it("単一選択: 当てはまる肢が2つ以上(または0)の判定は、どの選択肢にもならない", () => {
    const e = exam([true, false, false, false], "single"); // 「正しいもの」を1つ
    expect(impliedAnswerIndex(e, [true, true, false, false])).toBeNull();
    expect(impliedAnswerIndex(e, [false, false, false, false])).toBeNull();
  });

  it("単一選択: 判定を取り違えると、別の選択肢になる", () => {
    const e = exam([true, false, false, false], "single");
    // 肢2(0始まりで1)を「正しい」、肢1を「誤り」と判定した
    expect(impliedAnswerIndex(e, [false, true, false, false])).toBe(1);
  });

  it("組合せ: 正しく判定すれば、正解の選択肢になる(問いの向きによらず)", () => {
    for (let i = 0; i < 20; i++) {
      for (const flags of patterns(2)) {
        const q = fake(`q${i}`, 2, "宅建業法", flags);
        const e = buildExamQuestion(q, DATE, "combo");
        expect(impliedAnswerIndex(e, truth(flags))).toBe(e.answerIndex);
      }
    }
  });

  it("組合せ: 判定が選択肢のどれにも当たらなければ null", () => {
    const e = exam([true, true, false, false], "combo");
    // 3肢を「向きに当てはまる」と判定した
    expect(impliedAnswerIndex(e, [true, true, true, false])).toBeNull();
  });

  it("個数: ○と判定した肢の数の選択肢になる", () => {
    for (let n = 1; n <= 3; n++) {
      const flags = [0, 1, 2, 3].map((i) => i < n);
      const e = exam(flags, "count");
      expect(impliedAnswerIndex(e, truth(flags))).toBe(e.answerIndex);
    }
  });

  it("個数: ○0は「なし」、○4で「四つ」がなければ null", () => {
    const none = exam([false, false, false, false], "count");
    expect(none.options[none.answerIndex].label).toBe("なし");
    expect(impliedAnswerIndex(none, [false, false, false, false])).toBe(none.answerIndex);
    // 「一つ・二つ・三つ・なし」の問いに4肢とも○と判定した → 該当なし
    expect(impliedAnswerIndex(none, [true, true, true, true])).toBeNull();
  });
});
