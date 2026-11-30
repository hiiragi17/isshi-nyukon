"use client";

/**
 * 本試験形式の画面(①本試験形式 → ②全肢決着 → ③結果)。docs/design-exam-format.md。
 *
 * 通常の出題(`/play`)とは別の画面にして、通常の出題の挙動を変えない。入口は、ダッシュボードと
 * 範囲選択画面(`/play`)の「本試験形式で解く」。ここから通常の出題へも戻れる(#643)。
 * 問題は `?q=<問題ID>` で指定できる。省略時は、既存の優先度(弱点 > 復習期限切れ > 未着手 >
 * その他。`lib/exam-queue.ts`)で、全肢判定の問題から1問選ぶ。ミニ模試・召喚状(SRS)から本試験
 * 形式で出すかどうかは、まだ決めていない(設計メモ5章・8章)。
 */
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { QUESTIONS } from "@/data/questions";
import type { Question } from "@/types";
import { storage } from "@/lib/storage";
import { loadAttempts } from "@/lib/attempts";
import { jstDateKey } from "@/lib/exam-format";
import { isExamEligible, pickExamQuestion } from "@/lib/exam-queue";
import { shuffleInPlace } from "@/lib/quickPick";
import { AI_BLUE, SERIF } from "@/lib/tokens";
import { page, col } from "@/lib/gameStyles";
import { TermPopup } from "@/components/TermPopup";
import { ExamFlow } from "@/components/exam/ExamFlow";

/** 本試験形式に変換できる問題(全肢判定で、4肢のもの) */
const EXAM_QUESTIONS: Question[] = QUESTIONS.filter(isExamEligible);

/**
 * 次に出す問題を、既存の優先度(弱点 > 復習期限切れ > 未着手 > その他。`lib/exam-queue.ts`)
 * で選ぶ。成績を読めないときは、記録なし(=すべて未着手)として選ぶ。
 */
async function pickNext(excludeId?: string): Promise<Question> {
  let attempts: Awaited<ReturnType<typeof loadAttempts>>["current"] = [];
  try {
    attempts = (await loadAttempts(storage, QUESTIONS)).current;
  } catch (e) {
    console.error("[storage] getAttempts に失敗しました", e);
  }
  return (
    pickExamQuestion(EXAM_QUESTIONS, attempts, new Date(), shuffleInPlace, excludeId) ??
    EXAM_QUESTIONS[0]
  );
}

export default function ExamPage() {
  const router = useRouter();
  const [question, setQuestion] = useState<Question | null>(null);
  // 同じ問題を続けて解くときも、画面の状態を作り直すための連番
  const [seq, setSeq] = useState(0);
  const [dateKey, setDateKey] = useState("");
  const [lessonOpen, setLessonOpen] = useState(false);
  const [activeTerm, setActiveTerm] = useState<string | null>(null);

  // 出題する問題と出題日(JST)は、ブラウザで決める(サーバーの描画と食い違わせない)。
  // `?q=<問題ID>` があればその問題、なければ既存の優先度で選ぶ
  useEffect(() => {
    let alive = true;
    const id = new URLSearchParams(window.location.search).get("q");
    const fixed = EXAM_QUESTIONS.find((q) => q.id === id);
    // マウント後に一度だけ取り込む
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDateKey(jstDateKey(new Date()));
    if (fixed) setQuestion(fixed);
    else
      pickNext().then((q) => {
        if (alive) setQuestion(q);
      });
    return () => {
      alive = false;
    };
  }, []);

  const toTop = () => router.push("/");
  /** 通常の出題(範囲選択)へ */
  const toNormal = () => router.push("/play");
  const leave = (to: () => void, where: string) => {
    // 保存の成否はここでは断定しない(保存に失敗していると、画面の警告と食い違うため)
    if (window.confirm(`中断して${where}へ移ります。\nよろしいですか?`)) to();
  };
  const nextQuestion = () => {
    // 直前の問題の成績は保存済み。読み直して、次の問題を優先度で選ぶ
    pickNext(question?.id).then((q) => {
      setQuestion(q);
      setSeq((n) => n + 1);
      setLessonOpen(false);
      window.scrollTo?.(0, 0);
    });
  };

  if (!question || !dateKey) return null;

  return (
    <div style={page}>
      <div style={col}>
        {/* 検地帳か、通常の出題(範囲選択)へ移る。解いた肢の成績は保存されている */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 8,
            marginTop: -8,
            marginBottom: 4,
          }}
        >
          {[
            { label: "← 中断して検地帳へ", onClick: () => leave(toTop, "検地帳") },
            { label: "通常の出題へ →", onClick: () => leave(toNormal, "通常の出題(範囲選択)") },
          ].map((b) => (
            <button
              key={b.label}
              type="button"
              onClick={b.onClick}
              style={{
                minHeight: 44,
                padding: "0 2px",
                fontSize: 13,
                fontWeight: 700,
                fontFamily: SERIF,
                letterSpacing: 2,
                color: AI_BLUE,
                background: "transparent",
                border: "none",
                cursor: "pointer",
              }}
            >
              {b.label}
            </button>
          ))}
        </div>
        <ExamFlow
          key={`${question.id}-${seq}`}
          question={question}
          dateKey={dateKey}
          onTerm={(w) => setActiveTerm((cur) => (cur === w ? null : w))}
          lessonOpen={lessonOpen}
          onToggleLesson={() => setLessonOpen((v) => !v)}
          onNextQuestion={nextQuestion}
          onToTop={toTop}
          onToNormal={toNormal}
        />
        <TermPopup term={activeTerm} onClose={() => setActiveTerm(null)} />
      </div>
    </div>
  );
}
