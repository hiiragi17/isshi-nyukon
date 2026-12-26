import { describe, expect, it } from "vitest";
import type { Attempt, Category, Question } from "@/types";
import { buildExamSession, weightedBreakdown } from "@/lib/exam-session";

const NOW = new Date("2026-12-01T00:00:00Z");

function q(id: string, category: Category, topicId = id): Question {
  return {
    id,
    topicId,
    category,
    choices: [0, 1, 2, 3].map(() => ({ segments: ["a"], correct: true, reasons: [] })),
  } as unknown as Question;
}

const QUESTIONS = [
  q("g1", "宅建業法"),
  q("g2", "宅建業法"),
  q("g2b", "宅建業法", "g2"),
  q("k1", "権利関係(民法)"),
  q("k2", "権利関係(民法)"),
  q("h1", "法令上の制限"),
  q("z1", "税・その他"),
];

/** 最新が失点の記録(=弱点) */
const weak = (questionId: string): Attempt => ({
  questionId,
  choiceIndex: 0,
  pts: 0,
  max: 2,
  answeredAt: "2026-11-30T00:00:00Z",
  questionRevision: 1,
});

const ids = (qs: Question[]) => qs.map((x) => x.id);
const all = { count: 5, categories: [] as Category[], weighted: false };

describe("buildExamSession", () => {
  it("分野を絞る", () => {
    const got = buildExamSession(QUESTIONS, [], { ...all, categories: ["権利関係(民法)"] }, NOW);
    expect(ids(got)).toEqual(["k1", "k2"]);
  });

  it("弱点の問題を先に出す", () => {
    const got = buildExamSession(QUESTIONS, [weak("z1")], { ...all, count: 1 }, NOW);
    expect(ids(got)).toEqual(["z1"]);
  });

  it("同じ論点は重ねず、論点が足りないときだけ重ねる", () => {
    const gyoho = { ...all, categories: ["宅建業法"] as Category[] };
    expect(ids(buildExamSession(QUESTIONS, [], { ...gyoho, count: 2 }, NOW))).toEqual(["g1", "g2"]);
    expect(ids(buildExamSession(QUESTIONS, [], { ...gyoho, count: 3 }, NOW))).toEqual([
      "g1",
      "g2",
      "g2b",
    ]);
  });

  it("本試験の配分で割り振る", () => {
    const got = buildExamSession(QUESTIONS, [], { ...all, weighted: true }, NOW);
    expect(ids(got)).toEqual(["g1", "g2", "k1", "h1", "z1"]);
  });

  it("配分で選んでも、弱点の問題を先に出す", () => {
    const got = buildExamSession(QUESTIONS, [weak("z1")], { ...all, weighted: true }, NOW);
    expect(ids(got)[0]).toBe("z1");
  });

  it("配分でも、論点が足りる限り同じ論点を重ねない", () => {
    const pool = [...QUESTIONS, q("z2", "税・その他"), q("z3", "税・その他")];
    const got = buildExamSession(
      pool,
      [],
      { count: 5, categories: ["宅建業法", "税・その他"], weighted: true },
      NOW,
    );
    expect(got).toHaveLength(5);
    expect(new Set(got.map((x) => x.topicId)).size).toBe(5);
  });

  it("配分は、選んだ分野の中で割り振る", () => {
    expect(weightedBreakdown(3, ["宅建業法", "税・その他"])).toEqual([
      { category: "宅建業法", count: 2 },
      { category: "税・その他", count: 1 },
    ]);
  });
});
