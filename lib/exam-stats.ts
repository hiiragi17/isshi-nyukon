/**
 * 本試験形式の2軸(本試験形式の正解率 / 全肢決着率)の集計(#644)。
 * docs/design-exam-format.md 5章。渡すのは `lib/attempts.ts` を通した
 * **版番号が一致する記録だけ**。
 */
import type { Attempt, Question, QuestionAttempt } from "@/types";
import { itemCountOf } from "@/lib/items";

export type ExamStats = {
  /** 本試験形式で回答した回数 */
  total: number;
  /** そのうち本試験として正解した回数 */
  correct: number;
  /** 全肢の記録が揃っている回数(全肢決着率の分母) */
  decided: number;
  /** そのうち全肢が満点だった回数 */
  cleared: number;
  /** 全肢決着できたのに本試験形式で外した回数(形式への慣れ不足) */
  clearedButWrong: number;
  /** 全肢決着できず、本試験形式も外した回数(知識不足) */
  bothMissed: number;
};

export function examStats(
  questionAttempts: QuestionAttempt[],
  attempts: Attempt[],
  questions: Question[],
): ExamStats {
  const itemCount = new Map(questions.map((q) => [q.id, itemCountOf(q)]));
  // 挑戦ID → 肢番号 → 満点か
  const byAttempt = new Map<string, Map<number, boolean>>();
  for (const a of attempts) {
    if (!a.questionAttemptId) continue;
    const key = `${a.questionAttemptId}\n${a.questionId}`;
    const items = byAttempt.get(key) ?? new Map<number, boolean>();
    items.set(a.choiceIndex, a.pts === a.max);
    byAttempt.set(key, items);
  }

  const s: ExamStats = {
    total: 0,
    correct: 0,
    decided: 0,
    cleared: 0,
    clearedButWrong: 0,
    bothMissed: 0,
  };
  for (const qa of questionAttempts) {
    s.total += 1;
    if (qa.correct) s.correct += 1;
    const items = byAttempt.get(`${qa.id}\n${qa.questionId}`);
    // 中断や保存失敗で肢の記録が一部しかない挑戦は、全肢決着の集計に含めない
    if (!items || items.size !== itemCount.get(qa.questionId)) continue;
    const cleared = [...items.values()].every(Boolean);
    s.decided += 1;
    if (cleared) s.cleared += 1;
    if (!qa.correct) {
      if (cleared) s.clearedButWrong += 1;
      else s.bothMissed += 1;
    }
  }
  return s;
}
