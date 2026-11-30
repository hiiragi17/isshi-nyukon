/**
 * 本試験形式(#529)への変換。全肢判定(`zenshi`)の問題1問を、本試験の1問
 * (単一選択 / 組合せ / 個数)に変える純粋関数。
 *
 * 仕様は `docs/design-exam-format.md` の3章(「形式の適用条件」「第一版の決定」)。
 * - 使える形式は、問題の○の数で決まる(`availableFormats`)
 * - 使える形式が複数あるときは、分野ごとの重みで選ぶ(`chooseExamFormat`)。
 *   選ぶのは、問題IDと出題日(JST)から決まる疑似乱数。同じ日に開き直しても変わらない
 * - 問題データ(`types/`)は変えない。個数の答えも○の数から導く
 * - 記述が3つの個数問題(4肢から3肢を選ぶ変換)は、第一版では出さない(4肢のまま)
 *
 * 画面・記録には依存しない(React / localStorage を使わない)。
 */
import type { Category, ExamFormat, Question } from "@/types";

/** 本試験形式の3種類(型は `types/` に置く。問題単位の記録 `QuestionAttempt` が使う) */
export type { ExamFormat };

/** 第一版は4肢のみ(記述が3つの個数問題は出さない) */
const CHOICE_COUNT = 4;

/** 肢の見出し。単一選択は番号、組合せ・個数は ア〜エ(令和8年度の本試験の体裁) */
const NUMBER_LABELS = ["1", "2", "3", "4"];
const KANA_LABELS = ["ア", "イ", "ウ", "エ"];

/* ---------- 形式の適用条件(3章) ---------- */

/**
 * ○の数で使える形式。
 *
 * | ○の数 | 単一選択 | 組合せ | 個数 |
 * | 0     | 不可     | 不可   | 可(なし) |
 * | 1     | 可       | 不可   | 可 |
 * | 2     | 不可     | 可     | 可 |
 * | 3     | 可       | 不可   | 可 |
 * | 4     | 不可     | 不可   | 可 |
 */
export function availableFormats(correctCount: number): ExamFormat[] {
  const formats: ExamFormat[] = [];
  if (correctCount === 1 || correctCount === 3) formats.push("single");
  if (correctCount === 2) formats.push("combo");
  if (Number.isInteger(correctCount) && correctCount >= 0 && correctCount <= CHOICE_COUNT) {
    formats.push("count");
  }
  return formats;
}

/* ---------- 形式の選び方(分野ごとの重み) ---------- */

/**
 * 令和8年度の分野ごとの形式の出題数を重みにする(単一選択:個数:組合せ)。
 * 法令上の制限・税・その他は単一選択だけだったので、○0・○2・○4の問題も
 * 出せるよう、個数と組合せに最小の重み1を置く。
 */
export const FORMAT_WEIGHTS: Record<Category, Record<ExamFormat, number>> = {
  宅建業法: { single: 7, count: 9, combo: 4 },
  "権利関係(民法)": { single: 12, count: 1, combo: 1 },
  法令上の制限: { single: 16, count: 1, combo: 1 },
  "税・その他": { single: 16, count: 1, combo: 1 },
};

/* ---------- 疑似乱数(問題ID・日付から決まる) ---------- */

/** FNV-1a(32bit)。文字列から種を作る */
function hash32(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** mulberry32。種から [0,1) の列を返す */
function makeRandom(seed: string): () => number {
  let a = hash32(seed);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const JST_OFFSET_MS = 9 * 60 * 60 * 1000;

/** 出題日(JST)を `YYYY-MM-DD` にする。実行環境のタイムゾーンに依存しない */
export function jstDateKey(now: Date): string {
  const jst = new Date(now.getTime() + JST_OFFSET_MS);
  const y = jst.getUTCFullYear();
  const m = String(jst.getUTCMonth() + 1).padStart(2, "0");
  const d = String(jst.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/* ---------- 変換 ---------- */

function assertZenshi(q: Question): asserts q is Question & {
  choices: NonNullable<Question["choices"]>;
} {
  if ((q.type ?? "zenshi") !== "zenshi") {
    throw new Error(`本試験形式は zenshi のみ対象です: ${q.id} (type=${q.type})`);
  }
  if (!q.choices || q.choices.length !== CHOICE_COUNT) {
    throw new Error(
      `本試験形式は4肢の問題のみ対象です: ${q.id} (肢の数=${q.choices?.length ?? 0})`,
    );
  }
}

/** 問題の○の数 */
export function correctCountOf(q: Question): number {
  assertZenshi(q);
  return q.choices.filter((c) => c.correct).length;
}

/**
 * 問題に使う形式を選ぶ。使える形式が1つならそれを返す。複数あれば、分野の重みで
 * (使える形式の中だけで比べて)、問題IDと出題日から決まる疑似乱数で選ぶ。
 *
 * @param dateKey 出題日(JST)。`jstDateKey(new Date())` など
 */
export function chooseExamFormat(q: Question, dateKey: string): ExamFormat {
  const formats = availableFormats(correctCountOf(q));
  if (formats.length === 0) {
    throw new Error(`使える形式がありません: ${q.id}`);
  }
  if (formats.length === 1) return formats[0];

  const weights = FORMAT_WEIGHTS[q.category];
  const total = formats.reduce((sum, f) => sum + weights[f], 0);
  let r = makeRandom(`format|${q.id}|${dateKey}`)() * total;
  for (const f of formats) {
    r -= weights[f];
    if (r < 0) return f;
  }
  return formats[formats.length - 1];
}

/** 本試験形式の選択肢1つ */
export type ExamOption = {
  /** 表示用。単一選択=「1」、組合せ=「ア・イ」、個数=「一つ」 */
  label: string;
  /**
   * 単一選択・組合せで、この選択肢が指す肢(`Question.choices` の添字)。個数は空
   */
  choiceIndices: number[];
  /** 個数のとき、この選択肢が表す個数(「なし」は 0) */
  count?: number;
};

/** 本試験形式の1問 */
export type ExamQuestion = {
  questionId: string;
  format: ExamFormat;
  /** 問いが「正しいもの」を求めるか「誤っているもの」を求めるか(個数は常に correct) */
  ask: "correct" | "wrong";
  /** 問い文。「{topic}に関する次の記述のうち、〜。」 */
  stem: string;
  /** 肢(`Question.choices` と同じ順)の見出し */
  statementLabels: string[];
  options: ExamOption[];
  /** 正解の選択肢の添字(`options` の中) */
  answerIndex: number;
};

/** 4肢から作れる2肢の組合せ(添字の小さい順)。6通り */
const PAIRS: ReadonlyArray<readonly [number, number]> = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 2],
  [1, 3],
  [2, 3],
];

const COUNT_WORDS_WITH_FOUR = ["一つ", "二つ", "三つ", "四つ"];
const COUNT_WORDS_WITH_NONE = ["一つ", "二つ", "三つ", "なし"];

function stemOf(q: Question, tail: string): string {
  return `${q.topic}に関する次の記述のうち、${tail}`;
}

function buildSingle(q: Question & { choices: NonNullable<Question["choices"]> }): ExamQuestion {
  const corrects = q.choices.flatMap((c, i) => (c.correct ? [i] : []));
  // ○1つ →「正しいもの」/ ○3つ →「誤っているもの」。正解の肢が1つに決まる
  const ask = corrects.length === 1 ? "correct" : "wrong";
  const answer = q.choices.findIndex((c) => c.correct === (ask === "correct"));
  return {
    questionId: q.id,
    format: "single",
    ask,
    stem: stemOf(q, ask === "correct" ? "正しいものはどれか。" : "誤っているものはどれか。"),
    statementLabels: [...NUMBER_LABELS],
    options: NUMBER_LABELS.map((label, i) => ({ label, choiceIndices: [i] })),
    answerIndex: answer,
  };
}

function buildCombo(q: Question & { choices: NonNullable<Question["choices"]> }): ExamQuestion {
  // ○が2つなので、正しい肢も誤った肢も2つ。問いの向きによらず正解が1つに決まる
  const ask = makeRandom(`combo-ask|${q.id}`)() < 0.5 ? "correct" : "wrong";
  const target = ask === "correct";
  const answerPair = q.choices.flatMap((c, i) => (c.correct === target ? [i] : []));
  const isAnswer = (p: readonly [number, number]) => p[0] === answerPair[0] && p[1] === answerPair[1];

  // 6通りのうち正解を含む4つ。外す2つは、問題IDから決める
  const others = PAIRS.filter((p) => !isAnswer(p));
  const random = makeRandom(`combo-pairs|${q.id}`);
  const pool = [...others];
  const kept: Array<readonly [number, number]> = [];
  while (kept.length < 3) {
    const k = Math.floor(random() * pool.length);
    kept.push(pool.splice(k, 1)[0]);
  }
  const chosen = PAIRS.filter((p) => isAnswer(p) || kept.includes(p)); // 並びは PAIRS の順で固定
  return {
    questionId: q.id,
    format: "combo",
    ask,
    stem: stemOf(
      q,
      ask === "correct" ? "正しいものの組合せはどれか。" : "誤っているものの組合せはどれか。",
    ),
    statementLabels: [...KANA_LABELS],
    options: chosen.map((p) => ({
      label: `${KANA_LABELS[p[0]]}・${KANA_LABELS[p[1]]}`,
      choiceIndices: [p[0], p[1]],
    })),
    answerIndex: chosen.findIndex(isAnswer),
  };
}

function buildCount(q: Question & { choices: NonNullable<Question["choices"]> }): ExamQuestion {
  const n = q.choices.filter((c) => c.correct).length;
  // ○0 →「…・なし」/ ○4 →「…・四つ」/ ○1〜3 → 問題IDでどちらかに固定。正解は必ず入る
  const withNone = n === 0 ? true : n === 4 ? false : makeRandom(`count-variant|${q.id}`)() < 0.5;
  const words = withNone ? COUNT_WORDS_WITH_NONE : COUNT_WORDS_WITH_FOUR;
  const counts = withNone ? [1, 2, 3, 0] : [1, 2, 3, 4];
  return {
    questionId: q.id,
    format: "count",
    ask: "correct",
    stem: stemOf(q, "正しいものはいくつあるか。"),
    statementLabels: [...KANA_LABELS],
    options: words.map((label, i) => ({ label, choiceIndices: [], count: counts[i] })),
    answerIndex: counts.indexOf(n),
  };
}

/**
 * 全肢判定の問題を、本試験形式の1問にする。
 * 形式は `chooseExamFormat` で選ぶ(`format` を渡せば、その形式で作る)。
 *
 * @param dateKey 出題日(JST)
 * @throws zenshi でない問題・4肢でない問題・指定した形式が使えない問題
 */
export function buildExamQuestion(q: Question, dateKey: string, format?: ExamFormat): ExamQuestion {
  assertZenshi(q);
  const f = format ?? chooseExamFormat(q, dateKey);
  if (!availableFormats(correctCountOf(q)).includes(f)) {
    throw new Error(`この問題では ${f} を使えません: ${q.id} (○の数=${correctCountOf(q)})`);
  }
  if (f === "single") return buildSingle(q);
  if (f === "combo") return buildCombo(q);
  return buildCount(q);
}

/**
 * ②の判定(各肢を○×で独立に判定したもの)から、**①の問いにそう答えるはずの選択肢**を導く。
 * 結果画面で、①の答えと②の判定が食い違っていないかを示すのに使う
 * (docs/design-exam-format.md 2章・3章。②の途中では使わない=①の正誤を推測させないため)。
 *
 * - 単一選択・組合せ: 問いの向き(`ask`)に当てはまると判定した肢の集合と、選択肢が指す肢が
 *   一致するものを返す
 * - 個数: ○と判定した肢の数と、個数が一致する選択肢を返す
 *
 * 判定の組が、どの選択肢にも当てはまらないとき(単一選択で2肢を「正しい」と判定した、
 * 個数で「四つ」のない選択肢の問いに4肢とも○と判定した、など)は null。
 *
 * @param judgments 肢ごとの判定(true=○ 正しい / false=× 誤り)。`Question.choices` と同じ順
 */
export function impliedAnswerIndex(
  exam: ExamQuestion,
  judgments: readonly boolean[],
): number | null {
  if (exam.format === "count") {
    const n = judgments.filter(Boolean).length;
    const i = exam.options.findIndex((o) => o.count === n);
    return i < 0 ? null : i;
  }
  const wantsCorrect = exam.ask === "correct";
  const targets = judgments.flatMap((j, i) => (j === wantsCorrect ? [i] : []));
  const i = exam.options.findIndex(
    (o) =>
      o.choiceIndices.length === targets.length &&
      o.choiceIndices.every((c, k) => c === targets[k]),
  );
  return i < 0 ? null : i;
}
