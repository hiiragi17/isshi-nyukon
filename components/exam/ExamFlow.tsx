"use client";

/**
 * 本試験形式(#529)の1問: ①本試験形式 → ②全肢決着 → ③結果。
 * 設計は docs/design-exam-format.md の2章・3章・5章。
 *
 * - ①: 問い文と4肢、形式ごとの選択肢(`lib/exam-format.ts` の変換結果)を出し、1つ選ばせる。
 *   **①の正誤は、②の全肢の判定が終わるまで見せない**(①の答えから②の判定を決めさせない)
 * - ②: まず4肢の判定(○×)を先に集める。ここでも正誤は見せない。判定が出そろってから、
 *   肢ごとに既存の全肢決着(誤り箇所 → 理由)へ進む(`ZenshiEngine` の `preJudge`)。
 *   そのあとの段階では、肢ごとの正誤を示してよい(判定は確定して記録済みのため)
 * - ③: 肢ごとの採点、「本試験なら正解/不正解」、①の答えと②の判定の食い違い
 * - 記録: ①を選んだ時点で問題単位の記録(`QuestionAttempt`)を、②の肢を解き終えるたびに
 *   共通ID(`questionAttemptId`)つきの `Attempt` を保存する(#641)。①のあとで中断しても
 *   問題単位の記録は残る(肢の記録がない挑戦として扱う)
 * - 本試験形式の正解には得点を付けない(勘で点が伸びない、という核を保つ)
 */
import { useMemo, useState } from "react";
import type { Question } from "@/types";
import { storage } from "@/lib/storage";
import { revisionOf } from "@/lib/attempts";
import { maxOf } from "@/lib/scoring";
import {
  buildExamQuestion,
  impliedAnswerIndex,
  type ExamQuestion,
} from "@/lib/exam-format";
import { ATTEMPT_SAVE_ERROR } from "@/lib/storageErrors";
import { INK, CARD, AI_BLUE, SHU, GREEN, MUTED, LINE, SERIF, SANS, RADIUS } from "@/lib/tokens";
import { card } from "@/lib/gameStyles";
import { Eyebrow } from "@/components/Eyebrow";
import { Stamp } from "@/components/Stamp";
import { SceneCard } from "@/components/SceneCard";
import { termify } from "@/components/TermText";
import { ZenshiEngine } from "@/components/engine/ZenshiEngine";
import type { EngineResult } from "@/components/engine/types";

/** 1問の結果。複数問のセッションのまとめに使う(#659) */
export type ExamOutcome = {
  questionId: string;
  /** 本試験形式(①)で正解したか */
  correct: boolean;
  /** 全肢決着の得点と満点 */
  pts: number;
  max: number;
  /** ①の答えと、②の判定が一致したか */
  consistent: boolean;
};

type Stage = "pick" | "judge" | "limbs" | "result";

/** 挑戦ごとに一意なID。肢の `Attempt.questionAttemptId` と `QuestionAttempt.id` を結ぶ */
function newAttemptId(): string {
  const c = typeof crypto !== "undefined" ? crypto : undefined;
  if (c && typeof c.randomUUID === "function") return c.randomUUID();
  return `qa-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

const STEPS = ["① 本試験形式", "② 全肢決着", "③ 結果"] as const;

/** 今どの段階か(①②③)を示す見出し */
function StepHeader({ stage }: { stage: Stage }) {
  const current = stage === "pick" ? 0 : stage === "result" ? 2 : 1;
  return (
    <div style={{ marginBottom: 14 }}>
      <Eyebrow>本試験形式</Eyebrow>
      <ol
        aria-label="進み具合"
        style={{
          display: "flex",
          gap: 8,
          listStyle: "none",
          margin: "6px 0 0",
          padding: 0,
          fontFamily: SERIF,
          fontSize: 15,
        }}
      >
        {STEPS.map((label, i) => (
          <li
            key={label}
            aria-current={i === current ? "step" : undefined}
            style={{
              fontWeight: i === current ? 800 : 400,
              color: i === current ? INK : MUTED,
              borderBottom: `2px solid ${i === current ? SHU : "transparent"}`,
              paddingBottom: 2,
            }}
          >
            {label}
          </li>
        ))}
      </ol>
    </div>
  );
}

const primaryButton = {
  width: "100%",
  minHeight: 48,
  padding: "13px 0",
  fontSize: 16,
  fontWeight: 700,
  fontFamily: SERIF,
  letterSpacing: 3,
  color: CARD,
  background: INK,
  border: "none",
  borderRadius: RADIUS,
  cursor: "pointer",
} as const;

export function ExamFlow({
  question,
  dateKey,
  onTerm,
  lessonOpen,
  onToggleLesson,
  onNextQuestion,
  onToTop,
  onToNormal,
  nextLabel = "もう1問、本試験形式で解く",
  onResult,
  onSaveFailure,
}: {
  question: Question;
  /** 出題日(JST)。形式の選び方(分野ごとの重み)の疑似乱数に使う */
  dateKey: string;
  onTerm: (word: string) => void;
  lessonOpen: boolean;
  onToggleLesson: () => void;
  onNextQuestion: () => void;
  onToTop: () => void;
  /** 通常の出題(範囲選択)へ戻る(#643) */
  onToNormal: () => void;
  /** 結果画面の「次へ」のボタンの文言 */
  nextLabel?: string;
  /** 結果画面に進むときに、1回だけ呼ぶ */
  onResult?: (outcome: ExamOutcome) => void;
  /** 成績の保存に失敗するたびに呼ぶ(この画面を閉じたあとの失敗も含む) */
  onSaveFailure?: () => void;
}) {
  const exam: ExamQuestion = useMemo(
    () => buildExamQuestion(question, dateKey),
    [question, dateKey],
  );
  const choices = question.choices!;

  const [stage, setStage] = useState<Stage>("pick");
  const [attemptId] = useState(newAttemptId);
  const [pick, setPick] = useState<number | null>(null);
  const [judgments, setJudgments] = useState<Array<boolean | null>>(() =>
    choices.map(() => null),
  );
  const [limbIdx, setLimbIdx] = useState(0);
  const [results, setResults] = useState<Array<EngineResult | null>>(() =>
    choices.map(() => null),
  );
  const [saveFailures, setSaveFailures] = useState(0);

  /* ---------- ① ---------- */
  const confirmPick = () => {
    if (pick === null) return;
    const answeredAt = new Date().toISOString();
    storage
      .saveQuestionAttempt({
        id: attemptId,
        questionId: question.id,
        format: exam.format,
        selectedIndex: pick,
        selectedLabel: exam.options[pick].label,
        correct: pick === exam.answerIndex,
        // 画面が実際に表示した問題データの版(#592 と同じ意味)
        questionRevision: revisionOf(question),
        answeredAt,
      })
      .catch((e) => {
        console.error("[storage] saveQuestionAttempt に失敗しました", e);
        setSaveFailures((n) => n + 1);
        onSaveFailure?.();
      });
    setStage("judge");
  };

  /* ---------- ②(肢の記録) ---------- */
  const completeLimb = (ci: number, r: EngineResult) => {
    setResults((prev) => prev.map((x, i) => (i === ci ? r : x)));
    storage
      .saveAttempt({
        questionId: question.id,
        choiceIndex: ci,
        pts: r.pts,
        max: r.max,
        answeredAt: new Date().toISOString(),
        questionRevision: revisionOf(question),
        questionAttemptId: attemptId,
      })
      .catch((e) => {
        console.error("[storage] saveAttempt に失敗しました", e);
        setSaveFailures((n) => n + 1);
        onSaveFailure?.();
      });
  };

  const saveWarning = saveFailures > 0 && (
    <div
      role="alert"
      style={{
        ...card,
        padding: "12px 16px",
        marginBottom: 16,
        borderLeft: `4px solid ${SHU}`,
        fontSize: 13,
        lineHeight: 1.8,
      }}
    >
      {ATTEMPT_SAVE_ERROR}
    </div>
  );

  const statementText = (ci: number) => choices[ci].segments.join("");

  /* ================= ① 本試験形式 ================= */
  if (stage === "pick") {
    return (
      <>
        <StepHeader stage={stage} />
        {saveWarning}
        <SceneCard question={question} onTerm={onTerm} />
        <div style={{ ...card, padding: "20px 22px", margin: "8px 0 16px" }}>
          <p style={{ fontFamily: SERIF, fontSize: 16, lineHeight: 2, margin: "0 0 12px" }}>
            {exam.stem}
          </p>
          <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {choices.map((_, ci) => (
              <li
                key={ci}
                style={{
                  display: "flex",
                  gap: 10,
                  fontFamily: SERIF,
                  fontSize: 15.5,
                  lineHeight: 2,
                }}
              >
                <b style={{ flexShrink: 0, minWidth: 18 }}>{exam.statementLabels[ci]}</b>
                <span>{termify(statementText(ci), onTerm)}</span>
              </li>
            ))}
          </ol>
        </div>

        <div
          role="radiogroup"
          aria-label="答えを1つ選ぶ"
          style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}
        >
          {exam.options.map((o, oi) => {
            const on = pick === oi;
            return (
              <button
                key={oi}
                type="button"
                role="radio"
                aria-checked={on}
                className="opt-btn"
                onClick={() => setPick(oi)}
                style={{
                  textAlign: "left",
                  minHeight: 48,
                  padding: "10px 16px",
                  fontFamily: SERIF,
                  fontSize: 16,
                  fontWeight: on ? 800 : 400,
                  color: INK,
                  background: on ? "rgba(51,85,126,0.10)" : CARD,
                  border: `${on ? 2 : 1.5}px solid ${on ? AI_BLUE : LINE}`,
                  borderRadius: RADIUS,
                  cursor: "pointer",
                }}
              >
                {/* 単一選択は肢の番号そのものが選択肢。組合せ・個数は選択肢の番号を添える */}
                {exam.format === "single" ? o.label : `${oi + 1}. ${o.label}`}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          disabled={pick === null}
          onClick={confirmPick}
          style={{ ...primaryButton, opacity: pick === null ? 0.4 : 1 }}
        >
          この答えで決める
        </button>
        <p style={{ fontSize: 12, color: MUTED, lineHeight: 1.8, margin: "10px 0 0" }}>
          正解かどうかは、このあとの「全肢の判定」がすべて終わるまで示しません。
        </p>
      </>
    );
  }

  /* ================= ②a 4肢の判定を先に集める ================= */
  if (stage === "judge") {
    const done = judgments.filter((j) => j !== null).length;
    const allJudged = done === choices.length;
    return (
      <>
        <StepHeader stage={stage} />
        {saveWarning}
        <SceneCard question={question} onTerm={onTerm} />
        <div style={{ ...card, margin: "8px 0 16px", padding: "16px 20px" }}>
          <b style={{ fontFamily: SERIF, fontSize: 15 }}>
            各肢を、1つずつ独立に判定してください
          </b>
          <p style={{ fontSize: 12.5, color: MUTED, lineHeight: 1.8, margin: "6px 0 0" }}>
            ①で選んだ答えにとらわれず、肢ごとに「正しい」か「誤り」かを決めます。
            4肢の判定がすべて終わるまで、正誤は示しません。({done}/{choices.length}肢)
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 16 }}>
          {choices.map((_, ci) => (
            <div key={ci} style={{ ...card, padding: "16px 18px" }}>
              <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                <b style={{ fontFamily: SERIF, fontSize: 15.5, flexShrink: 0, minWidth: 18 }}>
                  {exam.statementLabels[ci]}
                </b>
                <p style={{ fontFamily: SERIF, fontSize: 15.5, lineHeight: 1.95, margin: 0 }}>
                  {termify(statementText(ci), onTerm)}
                </p>
              </div>
              <div
                role="group"
                aria-label={`肢${exam.statementLabels[ci]}の判定`}
                style={{ display: "flex", gap: 10 }}
              >
                {([true, false] as const).map((v) => {
                  const on = judgments[ci] === v;
                  const color = v ? INK : SHU;
                  return (
                    <button
                      key={String(v)}
                      type="button"
                      aria-pressed={on}
                      onClick={() =>
                        setJudgments((prev) => prev.map((x, i) => (i === ci ? v : x)))
                      }
                      style={{
                        flex: 1,
                        minHeight: 48,
                        fontFamily: SERIF,
                        fontSize: 16,
                        fontWeight: 700,
                        letterSpacing: 2,
                        color: on ? CARD : color,
                        background: on ? color : CARD,
                        border: `2px solid ${color}`,
                        borderRadius: RADIUS,
                        cursor: "pointer",
                      }}
                    >
                      {v ? "◯ 正しい" : "✕ 誤り"}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          disabled={!allJudged}
          onClick={() => {
            setLimbIdx(0);
            setStage("limbs");
          }}
          style={{ ...primaryButton, opacity: allJudged ? 1 : 0.4 }}
        >
          判定を確定して、理由づけへ
        </button>
      </>
    );
  }

  /* ================= ②b 肢ごとの全肢決着 ================= */
  if (stage === "limbs") {
    const ci = limbIdx;
    const last = ci + 1 >= choices.length;
    return (
      <>
        <StepHeader stage={stage} />
        {saveWarning}
        <div
          style={{
            fontFamily: SERIF,
            fontSize: 15,
            margin: "0 0 10px",
            display: "flex",
            gap: 8,
            alignItems: "baseline",
          }}
        >
          <b>肢 {exam.statementLabels[ci]}</b>
          <span style={{ color: MUTED }}>
            ({ci + 1} / {choices.length})
          </span>
        </div>
        <ZenshiEngine
          key={`${question.id}-${ci}`}
          question={question}
          ci={ci}
          preJudge={judgments[ci] as boolean}
          onTerm={onTerm}
          lessonOpen={lessonOpen}
          onToggleLesson={onToggleLesson}
          onComplete={(r) => completeLimb(ci, r)}
          nextLabel={last ? "結果を見る" : "次の肢へ"}
          onNext={() => {
            if (last) {
              const js = judgments as boolean[];
              onResult?.({
                questionId: question.id,
                correct: pick === exam.answerIndex,
                pts: results.reduce((s, r) => s + (r?.pts ?? 0), 0),
                max: choices.reduce((s, _, i) => s + maxOf(question, i), 0),
                consistent: impliedAnswerIndex(exam, js) === pick,
              });
              setStage("result");
            }
            else setLimbIdx(ci + 1);
          }}
        />
      </>
    );
  }

  /* ================= ③ 結果 ================= */
  const allJudgments = judgments as boolean[];
  const implied = impliedAnswerIndex(exam, allJudgments);
  const examCorrect = pick === exam.answerIndex;
  const consistent = implied === pick;
  const pts = results.reduce((s, r) => s + (r?.pts ?? 0), 0);
  const max = choices.reduce((s, _, ci) => s + maxOf(question, ci), 0);
  const pickedLabel = pick === null ? "" : exam.options[pick].label;
  const answerLabel = exam.options[exam.answerIndex].label;

  return (
    <>
      <StepHeader stage={stage} />
      {saveWarning}

      <div
        style={{
          ...card,
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "20px 22px",
          marginBottom: 12,
          borderLeft: `4px solid ${examCorrect ? GREEN : SHU}`,
        }}
      >
        <Stamp text={examCorrect ? "正" : "誤"} color={examCorrect ? GREEN : SHU} small />
        <div>
          <b style={{ fontFamily: SERIF, fontSize: 17, color: examCorrect ? GREEN : SHU }}>
            本試験なら、{examCorrect ? "正解" : "不正解"}
          </b>
          <p style={{ fontSize: 13.5, lineHeight: 1.8, margin: "4px 0 0" }}>
            あなたの答え: <b>{pickedLabel}</b>
            {!examCorrect && (
              <>
                ／ 正解: <b>{answerLabel}</b>
              </>
            )}
          </p>
        </div>
      </div>

      <div style={{ ...card, padding: "16px 20px", marginBottom: 12 }}>
        <Eyebrow>①の答えと②の判定</Eyebrow>
        {consistent ? (
          <p style={{ fontSize: 13.5, lineHeight: 1.9, margin: "6px 0 0" }}>
            ①の答えと、②の肢ごとの判定は一致しています。
          </p>
        ) : (
          <p style={{ fontSize: 13.5, lineHeight: 1.9, margin: "6px 0 0" }}>
            <b style={{ color: SHU }}>食い違っています。</b>
            ①では「{pickedLabel}」を選びましたが、②の判定からは
            {implied === null ? "どの選択肢にも当てはまりません" : `「${exam.options[implied].label}」になります`}
            。各肢は判定できていても、4肢を比べて選ぶ段階で迷う場合は、形式への慣れ不足かもしれません。
          </p>
        )}
      </div>

      <div style={{ ...card, padding: "16px 20px", marginBottom: 12 }}>
        <Eyebrow>肢ごとの採点</Eyebrow>
        <ul style={{ listStyle: "none", margin: "8px 0 0", padding: 0 }}>
          {choices.map((c, ci) => {
            const r = results[ci];
            const hit = allJudgments[ci] === c.correct;
            return (
              <li
                key={ci}
                style={{
                  display: "flex",
                  gap: 10,
                  alignItems: "baseline",
                  padding: "8px 0",
                  borderTop: ci === 0 ? "none" : `1px solid ${LINE}`,
                  fontSize: 13.5,
                  lineHeight: 1.8,
                }}
              >
                <b style={{ fontFamily: SERIF, flexShrink: 0, minWidth: 18 }}>
                  {exam.statementLabels[ci]}
                </b>
                <span style={{ flex: 1, minWidth: 0 }}>
                  判定 {allJudgments[ci] ? "◯" : "✕"}
                  <span style={{ color: hit ? GREEN : SHU }}>
                    {" "}
                    (正解は {c.correct ? "◯" : "✕"})
                  </span>
                </span>
                <span style={{ fontFamily: SERIF, fontWeight: 800, whiteSpace: "nowrap" }}>
                  {r?.pts ?? 0}
                  <span style={{ fontSize: 12, color: MUTED }}>/{r?.max ?? maxOf(question, ci)}点</span>
                </span>
              </li>
            );
          })}
        </ul>
        <p style={{ fontSize: 13.5, margin: "8px 0 0", paddingTop: 8, borderTop: `1px solid ${LINE}` }}>
          全肢決着: <b style={{ fontFamily: SERIF }}>{pts}</b>
          <span style={{ color: MUTED }}> / {max}点</span>
        </p>
        <p style={{ fontSize: 12, color: MUTED, lineHeight: 1.8, margin: "6px 0 0" }}>
          本試験形式の正解そのものには、得点を付けません(勘で当てても点は伸びません)。
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <button type="button" onClick={onNextQuestion} style={primaryButton}>
          {nextLabel}
        </button>
        <button
          type="button"
          onClick={onToTop}
          style={{
            ...primaryButton,
            color: AI_BLUE,
            background: CARD,
            border: `2px solid ${AI_BLUE}`,
            fontFamily: SANS,
            letterSpacing: 1,
          }}
        >
          検地帳へ戻る
        </button>
        <button
          type="button"
          onClick={onToNormal}
          style={{
            ...primaryButton,
            color: AI_BLUE,
            background: CARD,
            border: `2px solid ${AI_BLUE}`,
            fontFamily: SANS,
            letterSpacing: 1,
          }}
        >
          通常の出題へ(範囲を選ぶ)
        </button>
      </div>
    </>
  );
}
