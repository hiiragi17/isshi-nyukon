/**
 * 一肢入魂 — 成績の控え(バックアップ)入出力
 *
 * localStorage は端末・ブラウザに依存し、データ削除・プライベートモード・
 * 機種変更で消える。DB(Neon)へ分離する前の低コストな耐障害策として、
 * 全件履歴(Attempt[])を JSON で書き出し / 読み戻せるようにする。
 *
 * ここは DOM に依存しない純粋なシリアライズ / パースだけを担う。
 * ファイルのダウンロード・読み込みや storage への書き戻しは UI 層が行う。
 * 復元はまず「置換(上書き)」方針(design の判断どおり)で、
 * 不正・非対応の JSON は書き戻す前に BackupError で弾く。
 */
import type { Attempt, QuestionAttempt } from "@/types";
import { parseItemKey } from "@/lib/storage";
import { isQuestionAttempt } from "@/lib/question-attempt-guards";

/**
 * 控えのスキーマ識別子。storage.ts の保存キー(:v2)と歩調を合わせ、
 * スキーマを変えたときに古い控えを判別できるようにする。
 * v2 で `Attempt` に `questionRevision`(回答時の問題の版番号)を足した(#592)。
 * 本試験形式の問題単位の記録(`questionAttempts`)と、肢の `Attempt` の共通ID
 * (`questionAttemptId`)は、どちらも**任意項目**として同じ v2 に足した(#641)。
 * 持たない控え(この追加より前に書き出したもの)も、そのまま復元できる。
 */
export const BACKUP_SCHEMA = "isshi-nyukon:attempts:v2";

/**
 * 版番号を持たない旧形式の控え。どの版の問題への回答かを判別できないので、
 * 復元せずに断る(成績のリセットと同じ扱い)。
 */
const LEGACY_BACKUP_SCHEMAS: readonly string[] = ["isshi-nyukon:attempts:v1"];

/**
 * 書き出す控えファイルの中身。
 * favorites は任意項目(お気に入りの itemKey の配列)。お気に入りを含めない旧形式の控えも
 * 同じ schema のまま読めるよう、無いことを許す(#507)。
 */
export type BackupFile = {
  schema: string;
  exportedAt: string; // ISO日時(書き出した時刻)
  attempts: Attempt[];
  favorites?: string[];
  /** 本試験形式の問題単位の記録。持たない旧い控えも読める(#641) */
  questionAttempts?: QuestionAttempt[];
};

/**
 * 控えを読み込んだ結果。favorites が null は「控えにお気に入りが含まれない」(旧形式)で、
 * この場合は復元しても今のお気に入りに触らない。配列(空配列を含む)なら置換する。
 */
export type BackupContents = {
  attempts: Attempt[];
  favorites: string[] | null;
  /**
   * null は「控えに問題単位の記録が含まれない」(旧い控え)。この場合は復元しても
   * 今の問題単位の記録に触れない(お気に入りと同じ扱い)。配列(空を含む)なら置換する。
   */
  questionAttempts: QuestionAttempt[] | null;
};

/** 控えの不正(壊れた JSON・非対応スキーマ・欠けた項目)を表す例外 */
export class BackupError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "BackupError";
  }
}

/** Attempt として妥当な形か(復元時の異物混入を防ぐ) */
function isAttempt(v: unknown): v is Attempt {
  if (typeof v !== "object" || v === null) return false;
  const a = v as Record<string, unknown>;
  return (
    typeof a.questionId === "string" &&
    typeof a.choiceIndex === "number" &&
    typeof a.pts === "number" &&
    typeof a.max === "number" &&
    // 回答時の問題の版番号(1以上の整数)。集計は、これが現在の問題データの版と
    // 一致する記録だけを使う。現在の問題にない問題ID・版の記録も、ここでは弾かない
    // (読み込み側 lib/attempts.ts が無視する。お気に入りの控えと同じ扱い)
    typeof a.questionRevision === "number" &&
    Number.isInteger(a.questionRevision) &&
    a.questionRevision >= 1 &&
    // answeredAt は日時として解釈できる文字列に限る。壊れた値を復元すると
    // SRS(nextReviewDate → dueAt の toISOString)が Invalid Date で
    // 例外を投げ、ダッシュボードが描画できなくなるため、ここで弾く。
    typeof a.answeredAt === "string" &&
    !Number.isNaN(Date.parse(a.answeredAt)) &&
    // 共通ID(本試験形式の回答だけが持つ)は、あるなら空でない文字列。持たない記録
    // (通常の出題・calc・spot・本試験形式でない回答)は、正当な記録としてそのまま通す
    (a.questionAttemptId === undefined ||
      (typeof a.questionAttemptId === "string" && a.questionAttemptId !== ""))
  );
}

/**
 * 問題単位の記録と、共通IDで結ばれた肢の記録の突き合わせ(docs/design-exam-format.md 5章)。
 * 食い違い(`questionId` / `questionRevision`)は、正当な操作では起きず、記録の破損か
 * 改ざんを示す。そのまま取り込むと、別の問題の「本試験として正解」でこの問題が
 * 習熟になってしまうので、**インポート全体を断る**。
 *
 * 断らないもの(どれも正当な記録。1件も落とさない):
 * - 共通IDを持たない肢の記録(通常の出題・calc・spot・本試験形式でない回答)
 * - 肢の記録がない問題単位の記録(①のあとで中断した挑戦)
 * - 対応する問題単位の記録がない、共通IDつきの肢の記録(保存失敗など)
 */
function assertLinkedRecordsAgree(
  attempts: Attempt[],
  questionAttempts: QuestionAttempt[],
): void {
  const byId = new Map<string, QuestionAttempt>();
  for (const qa of questionAttempts) {
    if (byId.has(qa.id)) {
      throw new BackupError("控えの問題単位の記録に、IDが重複したものがあります。");
    }
    byId.set(qa.id, qa);
  }
  for (const a of attempts) {
    if (a.questionAttemptId === undefined) continue;
    const qa = byId.get(a.questionAttemptId);
    if (!qa) continue;
    if (qa.questionId !== a.questionId || qa.questionRevision !== a.questionRevision) {
      throw new BackupError(
        "控えの成績に、同じ挑戦を指す記録どうしで問題や版が食い違うものがあります。",
      );
    }
  }
}

/**
 * お気に入りとして妥当な形か。itemKey(`${questionId}-${choiceIndex}`)の形式の文字列だけの配列。
 * 形式だけを見る。問題データから消えた問題のキーは、読み込み側が無視するので弾かない
 * (問題の入れ替え前に書き出した控えも復元できるようにするため)。
 */
function isFavoriteList(v: unknown): v is string[] {
  return (
    Array.isArray(v) &&
    v.every((k) => typeof k === "string" && parseItemKey(k) !== null)
  );
}

/**
 * 全件履歴(と、渡されればお気に入り)を控えファイルの JSON 文字列にする
 * (整形して人が読める形で)。favorites を省くと、お気に入りを含まない控えになる。
 */
export function serializeBackup(
  attempts: Attempt[],
  now: Date = new Date(),
  favorites?: string[],
  questionAttempts?: QuestionAttempt[],
): string {
  const file: BackupFile = {
    schema: BACKUP_SCHEMA,
    exportedAt: now.toISOString(),
    attempts,
    ...(favorites ? { favorites } : {}),
    ...(questionAttempts ? { questionAttempts } : {}),
  };
  return JSON.stringify(file, null, 2);
}

/**
 * 控えファイルの JSON をパースし、妥当な成績とお気に入りを返す。
 * 壊れた JSON / 非対応スキーマ / 項目欠落は BackupError を投げる。
 * 例外を投げる = 呼び出し側は storage を一切書き換えずに終われる
 * (成績・お気に入りのどちらかが壊れていても、どちらも書き換えない)。
 */
export function parseBackupFile(json: string): BackupContents {
  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch {
    throw new BackupError("控えファイルとして読み取れません(JSONが壊れています)。");
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new BackupError("控えファイルの形式が違います。");
  }
  const file = parsed as Record<string, unknown>;

  if (
    typeof file.schema === "string" &&
    LEGACY_BACKUP_SCHEMAS.includes(file.schema)
  ) {
    throw new BackupError(
      "この控えは古い形式です(問題の版番号の記録がないため、復元できません)。",
    );
  }
  if (file.schema !== BACKUP_SCHEMA) {
    throw new BackupError(
      "この控えは対応していない版で書き出されています(復元できません)。",
    );
  }
  if (!Array.isArray(file.attempts)) {
    throw new BackupError("控えに成績データが含まれていません。");
  }
  if (!file.attempts.every(isAttempt)) {
    throw new BackupError("控えに壊れた成績データが含まれています。");
  }
  // favorites は旧形式の控えには無い。キーがあるのに配列でなければ壊れた控えとして弾く
  if ("favorites" in file && !isFavoriteList(file.favorites)) {
    throw new BackupError("控えに壊れたお気に入りデータが含まれています。");
  }
  // 問題単位の記録は旧い控えには無い。キーがあるのに形式が不正なら、控え全体を断る
  if (
    "questionAttempts" in file &&
    !(Array.isArray(file.questionAttempts) && file.questionAttempts.every(isQuestionAttempt))
  ) {
    throw new BackupError("控えに壊れた問題単位の記録が含まれています。");
  }
  const questionAttempts =
    "questionAttempts" in file ? (file.questionAttempts as QuestionAttempt[]) : null;
  if (questionAttempts) {
    assertLinkedRecordsAgree(file.attempts as Attempt[], questionAttempts);
  }
  return {
    attempts: file.attempts as Attempt[],
    favorites: "favorites" in file ? (file.favorites as string[]) : null,
    questionAttempts,
  };
}

/** 「AとB」「A、BとC」の形にする(項目が1つならそのまま) */
function joinJa(items: string[]): string {
  if (items.length <= 1) return items.join("");
  if (items.length === 2) return `${items[0]}と${items[1]}`;
  return `${items.slice(0, -1).join("、")}と${items[items.length - 1]}`;
}

/**
 * 復元の前に出す確認の文言。**この復元で何が置き換わり、何がそのまま残るか**を書く。
 * 控えに含まれるもの(成績・お気に入り・本試験形式の記録)は置き換わり、含まれない
 * 旧い控えのお気に入り・本試験形式の記録には触れない(`BackupContents` の null)。
 * 本試験形式の記録は、控えに空配列があれば、端末の記録を空に置き換える。
 *
 * @param existingQuestionAttempts いま端末にある本試験形式の記録の件数。控えに含まれない
 *   ときに「そのまま残ります」と書くかどうかの判定に使う(0件なら書かない)
 */
export function restoreConfirmMessage(
  contents: BackupContents,
  existingQuestionAttempts: number,
): string {
  const { attempts, favorites, questionAttempts } = contents;
  const included = [`成績${attempts.length}件`];
  const replaced = ["成績"];
  const kept: string[] = [];
  if (favorites) {
    included.push(`お気に入り${favorites.length}肢`);
    replaced.push("お気に入り");
  } else {
    kept.push("お気に入り");
  }
  if (questionAttempts) {
    included.push(`本試験形式の記録${questionAttempts.length}件`);
    replaced.push("本試験形式の記録");
  } else if (existingQuestionAttempts > 0) {
    kept.push("本試験形式の記録");
  }
  const keptNote =
    kept.length > 0
      ? `(この控えに${joinJa(kept)}は含まれないため、そのまま残ります)`
      : "";
  return `いまの記録を、控え(${included.join("・")})で置き換えます。\nこの端末の現在の${joinJa(replaced)}は失われます${keptNote}。よろしいですか?`;
}

/** 成績だけが必要な呼び出し側向け。お気に入りは読み捨てる */
export function parseBackup(json: string): Attempt[] {
  return parseBackupFile(json).attempts;
}

/** 控えファイルのファイル名。例: isshi-nyukon-backup-20260715.json */
export function backupFilename(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `isshi-nyukon-backup-${y}${m}${d}.json`;
}
