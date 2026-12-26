"use client";

/** 本試験形式の複数問セッションの、まとめの結果(#659) */
import type { Question } from "@/types";
import type { ExamOutcome } from "@/components/exam/ExamFlow";
import { INK, CARD, AI_BLUE, SHU, MUTED, LINE, SERIF, RADIUS } from "@/lib/tokens";
import { card } from "@/lib/gameStyles";
import { ATTEMPT_SAVE_ERROR } from "@/lib/storageErrors";
import { Eyebrow } from "@/components/Eyebrow";

/** 取りこぼし: 本試験形式で不正解、または全肢決着で失点した問題 */
export function isMissed(o: ExamOutcome): boolean {
  return !o.correct || o.pts < o.max;
}

const button = {
  width: "100%",
  minHeight: 48,
  fontSize: 16,
  fontWeight: 700,
  fontFamily: SERIF,
  letterSpacing: 2,
  borderRadius: RADIUS,
  cursor: "pointer",
  color: AI_BLUE,
  background: CARD,
  border: `2px solid ${AI_BLUE}`,
} as const;

export function ExamSummary({
  questions,
  outcomes,
  saveFailed,
  onRetryMissed,
  onRestart,
  onToTop,
}: {
  /** セッションで出した問題(出した順) */
  questions: Question[];
  outcomes: ExamOutcome[];
  /** 成績の保存に失敗した回答がある */
  saveFailed: boolean;
  onRetryMissed: (missed: Question[]) => void;
  onRestart: () => void;
  onToTop: () => void;
}) {
  const correct = outcomes.filter((o) => o.correct).length;
  const pts = outcomes.reduce((s, o) => s + o.pts, 0);
  const max = outcomes.reduce((s, o) => s + o.max, 0);
  const inconsistent = outcomes.filter((o) => !o.consistent).length;
  const missedIds = new Set(outcomes.filter(isMissed).map((o) => o.questionId));
  const missed = questions.filter((q) => missedIds.has(q.id));

  return (
    <>
      <Eyebrow>本試験形式</Eyebrow>
      <h1 style={{ fontFamily: SERIF, fontSize: 18, margin: "4px 0 16px" }}>まとめの結果</h1>

      {saveFailed && (
        <div
          role="alert"
          style={{ ...card, marginBottom: 12, borderLeft: `4px solid ${SHU}`, fontSize: 13, lineHeight: 1.8 }}
        >
          {ATTEMPT_SAVE_ERROR}
        </div>
      )}

      <div style={{ ...card, marginBottom: 12 }}>
        <p style={{ fontFamily: SERIF, fontSize: 17, margin: 0 }}>
          本試験なら、<b>{outcomes.length}問中{correct}問</b>正解
        </p>
        <p style={{ fontSize: 13.5, margin: "8px 0 0" }}>
          全肢決着: <b style={{ fontFamily: SERIF }}>{pts}</b>
          <span style={{ color: MUTED }}> / {max}点</span>
        </p>
        <p style={{ fontSize: 13.5, margin: "4px 0 0" }}>
          ①の答えと②の判定が食い違った問題: {inconsistent}問
        </p>
      </div>

      {missed.length > 0 && (
        <div style={{ ...card, marginBottom: 12 }}>
          <Eyebrow>取りこぼした問題</Eyebrow>
          <ul style={{ listStyle: "none", margin: "8px 0 0", padding: 0 }}>
            {missed.map((q, i) => (
              <li
                key={q.id}
                style={{
                  padding: "8px 0",
                  borderTop: i === 0 ? "none" : `1px solid ${LINE}`,
                  fontSize: 13.5,
                  lineHeight: 1.8,
                  color: INK,
                }}
              >
                <b style={{ color: SHU }}>{q.category}</b> {q.topic}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {missed.length > 0 && (
          <button
            type="button"
            onClick={() => onRetryMissed(missed)}
            style={{ ...button, color: CARD, background: INK, border: "none" }}
          >
            取りこぼしだけもう一度({missed.length}問)
          </button>
        )}
        <button type="button" onClick={onRestart} style={button}>
          問数と分野を選び直す
        </button>
        <button type="button" onClick={onToTop} style={button}>
          検地帳へ戻る
        </button>
      </div>
    </>
  );
}
