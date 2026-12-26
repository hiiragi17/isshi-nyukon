import { describe, expect, it } from "vitest";
import type { Attempt, Question, QuestionAttempt } from "@/types";
import { QUESTIONS } from "@/data/questions";
import { itemCountOf } from "@/lib/items";
import { examStats } from "./exam-stats";

const q: Question = QUESTIONS[0];
const n = itemCountOf(q);

const qa = (id: string, correct: boolean): QuestionAttempt => ({
  id,
  questionId: q.id,
  format: "single",
  selectedIndex: 0,
  selectedLabel: "ア",
  correct,
  questionRevision: 1,
  answeredAt: "2026-12-01T00:00:00.000Z",
});

/** 挑戦 id の肢の記録を count 件作る。missAt の肢だけ失点にする */
const items = (id: string, count = n, missAt?: number): Attempt[] =>
  Array.from({ length: count }, (_, i) => ({
    questionId: q.id,
    choiceIndex: i,
    pts: i === missAt ? 0 : 2,
    max: 2,
    answeredAt: "2026-12-01T00:00:00.000Z",
    questionRevision: 1,
    questionAttemptId: id,
  }));

describe("examStats", () => {
  it("記録がなければすべて0", () => {
    expect(examStats([], [], QUESTIONS)).toEqual({
      total: 0,
      correct: 0,
      decided: 0,
      cleared: 0,
      clearedButWrong: 0,
      bothMissed: 0,
    });
  });

  it("正解率と全肢決着率を別々に数え、外した理由を分ける", () => {
    const s = examStats(
      [qa("a", true), qa("b", false), qa("c", false)],
      [...items("a"), ...items("b"), ...items("c", n, 1)],
      QUESTIONS,
    );
    expect(s).toEqual({
      total: 3,
      correct: 1,
      decided: 3,
      cleared: 2,
      clearedButWrong: 1,
      bothMissed: 1,
    });
  });

  it("肢の記録が一部しかない・ない挑戦は、全肢決着の集計から除く", () => {
    const s = examStats(
      [qa("a", false), qa("b", true)],
      items("a", n - 1),
      QUESTIONS,
    );
    expect(s).toMatchObject({ total: 2, correct: 1, decided: 0, cleared: 0, bothMissed: 0 });
  });

  it("通常の出題の記録(共通IDなし)は数えない", () => {
    const plain = items("a").map((a) => ({ ...a, questionAttemptId: undefined }));
    expect(examStats([qa("a", true)], plain, QUESTIONS).decided).toBe(0);
  });
});
