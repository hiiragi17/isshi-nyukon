/**
 * 本試験形式(#529)で出す問題の選び方(#643)。
 *
 * 出題の優先度は、既存の召喚状キュー(`lib/srs.ts` の `buildSummonQueue`)と同じ
 * **弱点 > 復習期限切れ > 未着手 > その他**。優先度の仕組みそのものは変えず、肢ごとの分類を
 * 問題(4肢)単位に引き直して使う。
 *
 * - 問題の分類は、4肢のうち**いちばん優先度の高い肢の分類**(1肢でも弱点なら、その問題は弱点)
 * - 同じ分類の問題は、順序を `shuffle` に委ねる(既定は恒等=決定的。画面は Fisher–Yates を渡す)
 * - 本試験形式にできる問題(全肢判定の4肢)だけが対象。`calc` / `spot` は対象外
 *
 * 純粋関数のみ(React / localStorage に依存しない)。
 */
import type { Attempt, Question } from "@/types";
import { buildSummonQueue, type SrsBucket } from "@/lib/srs";
import type { Shuffle } from "@/lib/quickPick";

/**
 * 分類の優先順(先頭ほど先に出す)。`lib/srs.ts` の優先度(weak > due > new > later)と
 * 同じ並び。`lib/exam-queue.test.ts` が、`buildSummonQueue` の並びと食い違わないことを確かめる。
 */
const BUCKET_ORDER: readonly SrsBucket[] = ["weak", "due", "new", "later"];

/** 本試験形式に変換できる問題か(全肢判定で、4肢) */
export function isExamEligible(q: Question): boolean {
  return (q.type ?? "zenshi") === "zenshi" && q.choices?.length === 4;
}

/** 問題ごとの分類(4肢のうち、いちばん優先度の高いもの) */
function bucketsByQuestion(
  questions: Question[],
  attempts: Attempt[],
  now: Date,
): Map<string, SrsBucket> {
  const targets = questions.flatMap((q) =>
    q.choices!.map((_, choiceIndex) => ({ questionId: q.id, choiceIndex })),
  );
  const best = new Map<string, SrsBucket>();
  for (const s of buildSummonQueue(targets, attempts, now)) {
    const cur = best.get(s.questionId);
    if (!cur || BUCKET_ORDER.indexOf(s.bucket) < BUCKET_ORDER.indexOf(cur)) {
      best.set(s.questionId, s.bucket);
    }
  }
  return best;
}

/**
 * 本試験形式にできる問題を、出題の優先度順に並べる(同じ分類の中の順序は `shuffle`)。
 * 複数問のセッション(`lib/exam-session.ts`。#659)が使う。
 */
export function rankExamQuestions(
  questions: Question[],
  attempts: Attempt[],
  now: Date = new Date(),
  shuffle: Shuffle<Question> = (a) => a,
): Question[] {
  const eligible = questions.filter(isExamEligible);
  const buckets = bucketsByQuestion(eligible, attempts, now);
  return BUCKET_ORDER.flatMap((bucket) =>
    shuffle(eligible.filter((q) => buckets.get(q.id) === bucket)),
  );
}

/**
 * 本試験形式で出す問題を1つ選ぶ。出せる問題がなければ null。
 *
 * @param questions 候補(本試験形式にできない問題は、ここで除く)
 * @param attempts 集計に使ってよい成績(`lib/attempts.ts` の `loadAttempts().current`)
 * @param excludeId 直前に解いた問題。ほかに候補があるかぎり、続けて出さない
 */
export function pickExamQuestion(
  questions: Question[],
  attempts: Attempt[],
  now: Date = new Date(),
  shuffle: Shuffle<Question> = (a) => a,
  excludeId?: string,
): Question | null {
  const eligible = questions.filter(isExamEligible);
  const others = eligible.filter((q) => q.id !== excludeId);
  const pool = others.length > 0 ? others : eligible;
  if (pool.length === 0) return null;

  const buckets = bucketsByQuestion(pool, attempts, now);
  for (const bucket of BUCKET_ORDER) {
    const group = pool.filter((q) => buckets.get(q.id) === bucket);
    if (group.length > 0) return shuffle([...group])[0];
  }
  return null;
}
