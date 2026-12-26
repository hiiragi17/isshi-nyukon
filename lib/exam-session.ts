/**
 * 本試験形式の複数問セッション(#659)の出題構成。設計は docs/design-exam-format.md の9章。
 *
 * - 分野を絞り(未選択は全分野)、本試験形式の出題の優先度(`lib/exam-queue.ts`)で並べる
 * - 1回のセッションでは、同じ論点(`topicId`)を重ねない。論点が足りないときだけ重ねる
 * - 「本試験の配分」を選ぶと、分野ごとの問数を本試験の比(`lib/mock.ts`)で割り振る
 *
 * 純粋関数のみ(React / localStorage に依存しない)。
 */
import type { Attempt, Category, Question } from "@/types";
import { rankExamQuestions } from "@/lib/exam-queue";
import { allocateByWeight, buildMockSession, dedupeByTopic, EXAM_DISTRIBUTION } from "@/lib/mock";
import type { Shuffle } from "@/lib/quickPick";

/** 開始画面で選べる問数 */
export const SESSION_COUNTS = [1, 3, 5] as const;

/** 「本試験の配分」を選べる問数。3問では4分野に行き渡らない(税・その他が0問になる) */
export const WEIGHTED_COUNT = 5;

export type ExamSessionOptions = {
  count: number;
  /** 出題する分野。空なら全分野 */
  categories: Category[];
  /** 分野ごとの問数を、本試験の配分で割り振る */
  weighted: boolean;
};

/** 選んだ分野だけの本試験配分(未選択は全分野) */
function distributionFor(categories: Category[]) {
  return EXAM_DISTRIBUTION.filter(
    (d) => categories.length === 0 || categories.includes(d.category),
  );
}

/** 「本試験の配分」で、分野ごとに何問になるか(開始画面の内訳表示に使う) */
export function weightedBreakdown(
  count: number,
  categories: Category[],
): { category: Category; count: number }[] {
  const dist = distributionFor(categories);
  const counts = allocateByWeight(
    count,
    dist.map((d) => d.weight),
  );
  return dist.map((d, i) => ({ category: d.category, count: counts[i] }));
}

export function buildExamSession(
  questions: Question[],
  attempts: Attempt[],
  { count, categories, weighted }: ExamSessionOptions,
  now: Date = new Date(),
  shuffle: Shuffle<Question> = (a) => a,
): Question[] {
  const inScope = questions.filter(
    (q) => categories.length === 0 || categories.includes(q.category as Category),
  );
  const ranked = rankExamQuestions(inScope, attempts, now, shuffle);
  // 論点ごとに、いちばん優先度の高い1問を先に並べ、残りは後ろに回す
  const firsts = dedupeByTopic(ranked, (q) => q.topicId ?? q.id);
  const used = new Set(firsts.map((q) => q.id));
  const pool = [...firsts, ...ranked.filter((q) => !used.has(q.id))];

  if (!weighted) return pool.slice(0, Math.max(0, count));

  const allocate = (items: Question[], total: number) =>
    buildMockSession(items, (q) => q.category as Category, total, distributionFor(categories));
  // まず論点の重ならない問題で割り振り、足りないときだけ、重なる問題で埋める
  const picked = allocate(firsts, count);
  const rest = pool.slice(firsts.length);
  const selected = new Set([...picked, ...allocate(rest, count - picked.length)]);
  // 分野ごとに並んで返るので、優先度の順(弱点が先)に戻す
  return pool.filter((q) => selected.has(q));
}
