/**
 * lib/exam-queue.ts のユニットテスト(#643)。
 * 本試験形式で出す問題は、既存の召喚状キューと同じ優先度(弱点 > 復習期限切れ > 未着手 > その他)で選ぶ。
 * 優先度の仕組み(lib/srs.ts)を変えていないこと、問題単位の分類(4肢のうち最も優先度の高いもの)、
 * 本試験形式にできない問題を出さないことを固定する。
 */
import { describe, it, expect } from "vitest";
import type { Attempt, Question } from "@/types";
import { buildSummonQueue } from "@/lib/srs";
import { isExamEligible, pickExamQuestion } from "@/lib/exam-queue";

const NOW = new Date("2026-11-30T00:00:00.000Z");
const DAY = 24 * 60 * 60 * 1000;
const ago = (ms: number) => new Date(NOW.getTime() - ms).toISOString();

/** 4肢の全肢判定の問題(○×の並びは問わない) */
function zenshi(id: string, choiceCount = 4): Question {
  return {
    id,
    category: "宅建業法",
    topic: id,
    law: "テスト",
    lesson: [],
    choices: Array.from({ length: choiceCount }, (_, i) => ({
      segments: ["肢"],
      correct: i % 2 === 0,
      reasons: [],
      explanation: "",
    })),
  };
}

/** 肢 ci の満点(○肢=2 / ×肢=3)に合わせた記録 */
function attempt(
  questionId: string,
  ci: number,
  state: "weak" | "due" | "later",
  answeredAt?: string,
): Attempt {
  const max = ci % 2 === 0 ? 2 : 3;
  return {
    questionId,
    choiceIndex: ci,
    pts: state === "weak" ? 0 : max,
    max,
    // 満点の記録: due は昔(復習期限切れ)、later はついさっき(まだ期限が来ない)
    answeredAt: answeredAt ?? (state === "due" ? ago(100 * DAY) : ago(60 * 1000)),
    questionRevision: 1,
  };
}

/** 4肢すべてに、同じ状態の記録がある */
const allLimbs = (id: string, state: "weak" | "due" | "later"): Attempt[] =>
  [0, 1, 2, 3].map((ci) => attempt(id, ci, state));

const pickId = (qs: Question[], at: Attempt[], excludeId?: string) =>
  pickExamQuestion(qs, at, NOW, (a) => a, excludeId)?.id ?? null;

describe("pickExamQuestion — 既存の優先度で選ぶ", () => {
  const weak = zenshi("weak");
  const due = zenshi("due");
  const fresh = zenshi("fresh"); // 未着手
  const later = zenshi("later");
  const attempts = [
    ...allLimbs("weak", "weak"),
    ...allLimbs("due", "due"),
    ...allLimbs("later", "later"),
  ];

  it("弱点 > 復習期限切れ > 未着手 > その他 の順に出す", () => {
    const all = [later, fresh, due, weak]; // 並びは優先度と無関係にしておく
    expect(pickId(all, attempts)).toBe("weak");
    expect(pickId(all, attempts, "weak")).toBe("due");
    expect(pickId([later, fresh, due], attempts)).toBe("due");
    expect(pickId([later, fresh], attempts)).toBe("fresh");
    expect(pickId([later], attempts)).toBe("later");
  });

  it("4肢のうち1肢でも弱点なら、その問題は弱点として扱う(ほかの3肢が満点でも)", () => {
    const mixed = zenshi("mixed");
    const at = [
      attempt("mixed", 0, "weak"),
      attempt("mixed", 1, "later"),
      attempt("mixed", 2, "later"),
      attempt("mixed", 3, "later"),
      ...allLimbs("due", "due"),
    ];
    expect(pickId([due, mixed], at)).toBe("mixed");
  });

  it("4肢のうち1肢だけ未着手(残りは満点でまだ期限前)なら、未着手として扱う", () => {
    const partial = zenshi("partial");
    const at = [
      attempt("partial", 0, "later"),
      attempt("partial", 1, "later"),
      attempt("partial", 2, "later"),
      // 肢3は未着手
      ...allLimbs("later", "later"),
    ];
    expect(pickId([later, partial], at)).toBe("partial");
  });

  it("同じ分類の問題は、shuffle に委ねる(既定は与えた順)", () => {
    const a = zenshi("a");
    const b = zenshi("b");
    const c = zenshi("c");
    expect(pickId([a, b, c], [])).toBe("a");
    const reverse = (qs: Question[]) => [...qs].reverse();
    expect(pickExamQuestion([a, b, c], [], NOW, reverse)?.id).toBe("c");
  });

  it("shuffle は、いちばん優先度の高い分類の中だけに使う", () => {
    const seen: string[][] = [];
    const spy = (qs: Question[]) => {
      seen.push(qs.map((q) => q.id));
      return qs;
    };
    pickExamQuestion([later, fresh, weak, zenshi("weak2")], [...allLimbs("weak", "weak"), ...allLimbs("weak2", "weak"), ...allLimbs("later", "later")], NOW, spy);
    expect(seen).toEqual([["weak", "weak2"]]);
  });

  it("excludeId は、ほかに候補があるかぎり、続けて出さない", () => {
    expect(pickId([weak, fresh], attempts, "weak")).toBe("fresh");
  });

  it("候補が1問だけなら、excludeId でも、その問題を出す", () => {
    expect(pickId([weak], attempts, "weak")).toBe("weak");
  });

  it("候補がなければ null", () => {
    expect(pickId([], [])).toBeNull();
    expect(pickId([{ ...zenshi("c1"), type: "calc" }], [])).toBeNull();
  });
});

describe("本試験形式にできない問題は出さない", () => {
  it("calc / spot / 4肢でない問題は対象外", () => {
    expect(isExamEligible(zenshi("ok"))).toBe(true);
    expect(isExamEligible(zenshi("three", 3))).toBe(false);
    expect(isExamEligible({ ...zenshi("c"), type: "calc" })).toBe(false);
    expect(isExamEligible({ ...zenshi("s"), type: "spot" })).toBe(false);
    expect(isExamEligible({ ...zenshi("n"), choices: undefined })).toBe(false);
  });

  it("対象外の問題が弱点でも、本試験形式には出さない", () => {
    const calcWeak: Question = { ...zenshi("calcWeak"), type: "calc" };
    const ok = zenshi("ok");
    const at = [attempt("calcWeak", 0, "weak")];
    expect(pickId([calcWeak, ok], at)).toBe("ok");
  });
});

describe("召喚状キュー(lib/srs.ts)の優先度と食い違わない", () => {
  it("先頭の肢の分類と、選ばれた問題の分類が一致する(分類の組み合わせを総当たり)", () => {
    const states = ["weak", "due", "later", "new"] as const;
    for (const s0 of states) {
      for (const s1 of states) {
        const q0 = zenshi("q0");
        const q1 = zenshi("q1");
        const make = (id: string, s: (typeof states)[number]): Attempt[] =>
          s === "new" ? [] : allLimbs(id, s);
        const at = [...make("q0", s0), ...make("q1", s1)];
        const chosen = pickExamQuestion([q0, q1], at, NOW, (a) => a)!;
        const targets = [q0, q1].flatMap((q) =>
          q.choices!.map((_, choiceIndex) => ({ questionId: q.id, choiceIndex })),
        );
        const head = buildSummonQueue(targets, at, NOW)[0];
        // 召喚状の先頭の肢がある問題の分類 = 選ばれた問題の分類
        const bucketOf = (id: string) =>
          buildSummonQueue(targets, at, NOW).find((x) => x.questionId === id)!.bucket;
        expect(bucketOf(chosen.id)).toBe(head.bucket);
      }
    }
  });
});
