/**
 * 問題単位の記録(`QuestionAttempt`)の形式の判定。
 *
 * 控えの復元(`lib/backup.ts`。不正があれば控え全体を断る)と、保存データの読み込み
 * (`lib/storage.ts`。不正な要素だけを取り除く)の両方が使う。`lib/backup.ts` は
 * `lib/storage.ts` を import しているので、判定をどちらかに置くと循環 import になる。
 * そのため、型だけに依存するこのファイルに置く。
 */
import type { ExamFormat, QuestionAttempt } from "@/types";

const EXAM_FORMATS: readonly ExamFormat[] = ["single", "combo", "count"];

/** QuestionAttempt として妥当な形か(型の不一致を弾く。IDの重複は別に調べる) */
export function isQuestionAttempt(v: unknown): v is QuestionAttempt {
  if (typeof v !== "object" || v === null) return false;
  const a = v as Record<string, unknown>;
  return (
    typeof a.id === "string" &&
    a.id !== "" &&
    typeof a.questionId === "string" &&
    typeof a.format === "string" &&
    (EXAM_FORMATS as readonly string[]).includes(a.format) &&
    typeof a.selectedIndex === "number" &&
    Number.isInteger(a.selectedIndex) &&
    a.selectedIndex >= 0 &&
    typeof a.selectedLabel === "string" &&
    typeof a.correct === "boolean" &&
    typeof a.questionRevision === "number" &&
    Number.isInteger(a.questionRevision) &&
    a.questionRevision >= 1 &&
    typeof a.answeredAt === "string" &&
    !Number.isNaN(Date.parse(a.answeredAt))
  );
}
