"use client";

/**
 * 本試験形式の画面(①本試験形式 → ②全肢決着 → ③結果)。docs/design-exam-format.md。
 *
 * 通常の出題(`/play`)とは別の画面にして、通常の出題の挙動を変えない。出題の入口(通常との
 * 切替・ミニ模試との接続)は別イシュー(#643)で足す。ここでは、問題を `?q=<問題ID>` で指定
 * できる(省略時は、全肢判定の問題からランダムに1問)。
 */
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { QUESTIONS } from "@/data/questions";
import type { Question } from "@/types";
import { jstDateKey } from "@/lib/exam-format";
import { AI_BLUE, SERIF } from "@/lib/tokens";
import { page, col } from "@/lib/gameStyles";
import { TermPopup } from "@/components/TermPopup";
import { ExamFlow } from "@/components/exam/ExamFlow";

/** 本試験形式に変換できる問題(全肢判定で、4肢のもの) */
const EXAM_QUESTIONS: Question[] = QUESTIONS.filter(
  (q) => (q.type ?? "zenshi") === "zenshi" && q.choices?.length === 4,
);

function pickRandom(excludeId?: string): Question {
  const pool = EXAM_QUESTIONS.filter((q) => q.id !== excludeId);
  const from = pool.length > 0 ? pool : EXAM_QUESTIONS;
  return from[Math.floor(Math.random() * from.length)];
}

export default function ExamPage() {
  const router = useRouter();
  const [question, setQuestion] = useState<Question | null>(null);
  // 同じ問題を続けて解くときも、画面の状態を作り直すための連番
  const [seq, setSeq] = useState(0);
  const [dateKey, setDateKey] = useState("");
  const [lessonOpen, setLessonOpen] = useState(false);
  const [activeTerm, setActiveTerm] = useState<string | null>(null);

  // 出題する問題と出題日(JST)は、ブラウザで決める(サーバーの描画と食い違わせない)
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("q");
    const fixed = EXAM_QUESTIONS.find((q) => q.id === id);
    // マウント後に一度だけ取り込む
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setQuestion(fixed ?? pickRandom());
    setDateKey(jstDateKey(new Date()));
  }, []);

  const toTop = () => router.push("/");
  const quit = () => {
    if (window.confirm("中断して検地帳へ戻ります。\n解いた肢の成績は保存されています。よろしいですか?")) toTop();
  };
  const nextQuestion = () => {
    setQuestion((cur) => pickRandom(cur?.id));
    setSeq((n) => n + 1);
    setLessonOpen(false);
    window.scrollTo?.(0, 0);
  };

  if (!question || !dateKey) return null;

  return (
    <div style={page}>
      <div style={col}>
        <button
          type="button"
          onClick={quit}
          style={{
            minHeight: 44,
            padding: "0 2px",
            marginTop: -8,
            marginBottom: 4,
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
          ← 中断して検地帳へ
        </button>
        <ExamFlow
          key={`${question.id}-${seq}`}
          question={question}
          dateKey={dateKey}
          onTerm={(w) => setActiveTerm((cur) => (cur === w ? null : w))}
          lessonOpen={lessonOpen}
          onToggleLesson={() => setLessonOpen((v) => !v)}
          onNextQuestion={nextQuestion}
          onToTop={toTop}
        />
        <TermPopup term={activeTerm} onClose={() => setActiveTerm(null)} />
      </div>
    </div>
  );
}
