/**
 * 一肢入魂 — 進捗集計(検地帳・論点選択画面の共通ロジック)
 *
 * 「肢ごとの最新結果」から、論点1件の習熟統計(TopicProgress)と、
 * 分野・全体単位のサマリ「完璧 X/Y論点・獲得 P/M点」(ProgressSummary)を導出する。
 * 検地帳(app/page.tsx)と論点選択画面(app/play/page.tsx)で同じ定義を共有し、
 * 集計ロジックの二重実装を防ぐ。
 *
 * データ源は必ず StorageAdapter 経由の全件履歴(latestByItem で最新化したもの)。
 * getResult の形は Attempt にも play 画面の history エントリにも合わせてある。
 */
import type { Question, QuestionAttempt } from "@/types";
import { itemCountOf } from "@/lib/items";
import { questionMax } from "@/lib/scoring";

/** 肢1件の最新結果。answeredAt は最終審理日の導出に使う(省略可) */
export type ItemResult = {
  pts: number;
  max: number;
  answeredAt?: string;
  /**
   * 本試験形式の回答だけが持つ共通ID(`Attempt.questionAttemptId`)。通常の出題・
   * `calc`・`spot` の回答は持たない。習熟(`level`)の判定で、本試験形式の正解を
   * 求めるかどうかを決める。
   */
  questionAttemptId?: string;
};

/**
 * 共通ID(`QuestionAttempt.id`)が「本試験として正解」かを返す関数。
 * 対応する問題単位の記録がない(保存失敗など・版が合わず集計から外れた)ときは false。
 */
export type ExamCorrectLookup = (questionAttemptId: string) => boolean;

/**
 * 問題単位の記録から `ExamCorrectLookup` を作る。**`lib/attempts.ts` の
 * `currentQuestionAttempts` を通した記録**を渡すこと(版が合わない記録で習熟に
 * しないため)。
 */
export function examCorrectLookup(
  questionAttempts: QuestionAttempt[],
): ExamCorrectLookup {
  const correct = new Map<string, boolean>();
  for (const qa of questionAttempts) correct.set(qa.id, qa.correct);
  return (id) => correct.get(id) === true;
}

/** 論点(問題)1件の習熟統計 */
export type TopicProgress = {
  /** 肢数 */
  n: number;
  /** 挑戦済みの肢数 */
  tried: number;
  /** 最新で満点の肢数 */
  perfect: number;
  /** 最新で失点した肢数 */
  weak: number;
  /** 未挑戦の肢数 */
  untried: number;
  /** 挑戦済み肢の最新得点の合計 */
  pts: number;
  /** 論点満点(lib/scoring の questionMax) */
  max: number;
  /** 最終審理日時(ISO)。未挑戦なら null */
  lastAt: string | null;
  /** 0=未着手 / 1=学習中 / 2=完璧(全肢が最新で満点) */
  level: 0 | 1 | 2;
};

/**
 * 論点1件の習熟統計を「肢ごとの最新結果」から導く。
 * getResult は肢番号 ci の最新結果を返す(未挑戦は undefined)。
 *
 * **習熟(`level` = 2)の条件**(docs/design-exam-format.md 5章「勘の扱い」):
 * - 全肢の最新が満点であること(これまでどおり必須)
 * - 最新の記録のどれも共通ID(`questionAttemptId`)を持たないとき(通常の出題・`calc`・
 *   `spot`)は、これだけ。本試験形式の正解は求めない
 * - 最新の記録に共通IDを持つもの(本試験形式の回答)が含まれるときは、**含まれる
 *   すべての共通IDが「本試験として正解」**(`examCorrect`)であること。1つでも不正解、
 *   または対応する問題単位の記録がないときは、満点でも習熟にしない(`level` = 1)
 *   - 一部の肢が、あとから通常の出題で回答し直されて共通IDを失っても、残りの肢の
 *     共通IDがすべて正解なら習熟のまま(通常の復習で習熟が取り消されない)
 *   - 4肢すべてが共通IDを持たない記録に更新されたら、これまでの条件(満点)で判定する
 * - 共通IDがあるのに `examCorrect` が渡されないときは、習熟にしない(fail-closed)
 *
 * 肢ごとの満点・失点(`perfect` / `weak`)と得点は、本試験形式の正解の影響を受けない。
 */
export function topicProgress(
  q: Question,
  getResult: (ci: number) => ItemResult | undefined,
  examCorrect?: ExamCorrectLookup,
): TopicProgress {
  const n = itemCountOf(q);
  let tried = 0;
  let perfect = 0;
  let weak = 0;
  let pts = 0;
  let lastAt: string | null = null;
  const examIds = new Set<string>();
  for (let ci = 0; ci < n; ci++) {
    const r = getResult(ci);
    if (!r) continue;
    if (r.questionAttemptId) examIds.add(r.questionAttemptId);
    tried++;
    pts += r.pts;
    if (r.pts >= r.max) perfect++;
    else weak++;
    if (r.answeredAt && (!lastAt || r.answeredAt > lastAt)) lastAt = r.answeredAt;
  }
  // 全肢が満点でも、本試験形式の回答を含むときは、その本試験形式の正解を求める
  const examOk =
    examIds.size === 0 ||
    (examCorrect !== undefined && [...examIds].every((id) => examCorrect(id)));
  const level = tried === 0 ? 0 : perfect === n && examOk ? 2 : 1;
  return {
    n,
    tried,
    perfect,
    weak,
    untried: n - tried,
    pts,
    max: questionMax(q),
    lastAt,
    level,
  };
}

/**
 * 同じ論点(topicId)を持つ複数バリアント(頻出論点の2周目)の TopicProgress を
 * 1件の論点統計に畳み込む(Issue #165)。件数・得点は合算し、`level` は
 * **全バリアントが完璧のときだけ 2**(どちらか一方の型を覚えただけでは
 * 完璧扱いにしない。lib/growth.ts の sealFrom と同じ考え方)。
 * `stats` は空でないこと(呼び出し側で1論点=1件以上を保証する)。
 */
export function groupTopicProgress(stats: TopicProgress[]): TopicProgress {
  const n = stats.reduce((a, s) => a + s.n, 0);
  const tried = stats.reduce((a, s) => a + s.tried, 0);
  const perfect = stats.reduce((a, s) => a + s.perfect, 0);
  const weak = stats.reduce((a, s) => a + s.weak, 0);
  const pts = stats.reduce((a, s) => a + s.pts, 0);
  const max = stats.reduce((a, s) => a + s.max, 0);
  const lastAt = stats.reduce<string | null>(
    (acc, s) => (s.lastAt && (!acc || s.lastAt > acc) ? s.lastAt : acc),
    null,
  );
  const level = tried === 0 ? 0 : stats.every((s) => s.level === 2) ? 2 : 1;
  return { n, tried, perfect, weak, untried: n - tried, pts, max, lastAt, level };
}

/** 複数論点のサマリ。分野単位にも全体にも同じ形で使う */
export type ProgressSummary = {
  /** 論点数 */
  topics: number;
  /** 完璧(level=2)に到達した論点数 */
  perfectTopics: number;
  /** 獲得点(挑戦済み肢の最新得点の合計) */
  pts: number;
  /** 満点(未挑戦分も含む全論点の満点合計) */
  max: number;
};

/** 論点統計の集合を「完璧 X/Y論点・獲得 P/M点」に畳み込む */
export function summarizeProgress(list: TopicProgress[]): ProgressSummary {
  let perfectTopics = 0;
  let pts = 0;
  let max = 0;
  for (const t of list) {
    if (t.level === 2) perfectTopics++;
    pts += t.pts;
    max += t.max;
  }
  return { topics: list.length, perfectTopics, pts, max };
}
