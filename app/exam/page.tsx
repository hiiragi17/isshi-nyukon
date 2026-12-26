"use client";

/**
 * 本試験形式の画面(開始画面 → ①本試験形式 → ②全肢決着 → ③結果 → まとめ)。
 * docs/design-exam-format.md(複数問のセッションは9章)。
 *
 * 通常の出題(`/play`)とは別の画面にして、通常の出題の挙動を変えない。入口は、ダッシュボードと
 * 範囲選択画面(`/play`)の「本試験形式で解く」。ここから通常の出題へも戻れる(#643)。
 * 開始画面で問数(1・3・5)と分野を選ぶ(#659)。`?q=<問題ID>` を指定したときは、開始画面を
 * 飛ばしてその1問を出す。出題の優先度は、弱点 > 復習期限切れ > 未着手 > その他。
 */
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { QUESTIONS } from "@/data/questions";
import type { Question } from "@/types";
import { storage } from "@/lib/storage";
import { loadAttempts } from "@/lib/attempts";
import { jstDateKey } from "@/lib/exam-format";
import { isExamEligible, pickExamQuestion } from "@/lib/exam-queue";
import { buildExamSession, type ExamSessionOptions } from "@/lib/exam-session";
import { shuffleInPlace } from "@/lib/quickPick";
import { AI_BLUE, SERIF } from "@/lib/tokens";
import { page, col } from "@/lib/gameStyles";
import { TermPopup } from "@/components/TermPopup";
import { ExamFlow, type ExamOutcome } from "@/components/exam/ExamFlow";
import { ExamStart } from "@/components/exam/ExamStart";
import { ExamSummary } from "@/components/exam/ExamSummary";

/** 本試験形式に変換できる問題(全肢判定で、4肢のもの) */
const EXAM_QUESTIONS: Question[] = QUESTIONS.filter(isExamEligible);

/** 成績を読む。読めないときは、記録なし(=すべて未着手)として扱う */
async function readAttempts() {
  try {
    return (await loadAttempts(storage, QUESTIONS)).current;
  } catch (e) {
    console.error("[storage] getAttempts に失敗しました", e);
    return [];
  }
}

/** 「もう1問」で出す問題。選んだ分野の中で、直前の問題を避けて選ぶ */
async function pickNext(options: ExamSessionOptions, excludeId?: string): Promise<Question> {
  const scoped = EXAM_QUESTIONS.filter(
    (q) => options.categories.length === 0 || options.categories.some((c) => c === q.category),
  );
  return (
    pickExamQuestion(scoped, await readAttempts(), new Date(), shuffleInPlace, excludeId) ??
    EXAM_QUESTIONS[0]
  );
}

type View = "loading" | "start" | "question" | "summary";

export default function ExamPage() {
  const router = useRouter();
  const [view, setView] = useState<View>("loading");
  const [options, setOptions] = useState<ExamSessionOptions>({
    count: 1,
    categories: [],
    weighted: false,
  });
  // セッションで出す問題と、いま何問めか
  const [queue, setQueue] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [outcomes, setOutcomes] = useState<ExamOutcome[]>([]);
  // 複数問のセッション(最後にまとめを出す)か。取りこぼしが1問だけの再挑戦もセッションのまま
  const [isSession, setIsSession] = useState(false);
  // このセッションで成績の保存に失敗したか(まとめの結果でも知らせる)
  const [saveFailed, setSaveFailed] = useState(false);
  // 画面を切り替えたら、切り替えた先へフォーカスを移す(押したボタンが消えるため)
  const content = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);
  // 同じ問題を続けて解くときも、画面の状態を作り直すための連番
  const [seq, setSeq] = useState(0);
  const [dateKey, setDateKey] = useState("");
  const [lessonOpen, setLessonOpen] = useState(false);
  const [activeTerm, setActiveTerm] = useState<string | null>(null);

  const show = (next: View) => {
    moveFocus.current = true;
    setView(next);
    setLessonOpen(false);
    setActiveTerm(null);
    window.scrollTo?.(0, 0);
  };
  const run = (questions: Question[], session: boolean) => {
    setIsSession(session);
    setQueue(questions);
    setIndex(0);
    setOutcomes([]);
    setSaveFailed(false);
    setSeq((n) => n + 1);
    setDateKey(jstDateKey(new Date()));
    show("question");
  };

  // `?q=<問題ID>` があればその1問、なければ開始画面。ブラウザで決める
  // (サーバーの描画と食い違わせない)
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("q");
    const fixed = EXAM_QUESTIONS.find((q) => q.id === id);
    // マウント後に一度だけ取り込む
    /* eslint-disable react-hooks/set-state-in-effect */
    setDateKey(jstDateKey(new Date()));
    if (fixed) {
      setQueue([fixed]);
      setView("question");
    } else setView("start");
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    content.current?.focus({ preventScroll: true });
  }, [view, seq]);

  const start = async () => {
    const questions = buildExamSession(
      EXAM_QUESTIONS,
      await readAttempts(),
      options,
      new Date(),
      shuffleInPlace,
    );
    if (questions.length > 0) run(questions, options.count > 1);
  };

  const question = queue[index];
  const last = index + 1 >= queue.length;

  const toTop = () => router.push("/");
  /** 通常の出題(範囲選択)へ */
  const toNormal = () => router.push("/play");
  const leave = (to: () => void, where: string) => {
    // 保存の成否はここでは断定しない(保存に失敗していると、画面の警告と食い違うため)
    if (window.confirm(`中断して${where}へ移ります。\nよろしいですか?`)) to();
  };
  const nextQuestion = () => {
    if (isSession) {
      if (last) return show("summary");
      setIndex(index + 1);
      setSeq((n) => n + 1);
      return show("question");
    }
    // 1問のとき。直前の問題の成績は保存済みなので、読み直して次の問題を選ぶ
    pickNext(options, question?.id).then((q) => run([q], false));
  };

  if (view === "loading") return null;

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
            { label: view === "question" ? "← 中断して検地帳へ" : "← 検地帳へ", onClick: () => (view === "question" ? leave(toTop, "検地帳") : toTop()) },
            {
              label: "通常の出題へ →",
              onClick: () =>
                view === "question" ? leave(toNormal, "通常の出題(範囲選択)") : toNormal(),
            },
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
        <div ref={content} tabIndex={-1} data-testid="exam-content" style={{ outline: "none" }}>
          {view === "start" && <ExamStart options={options} onChange={setOptions} onStart={start} />}
          {view === "question" && question && (
            <>
              {isSession && (
                <p style={{ fontFamily: SERIF, fontSize: 15, margin: "0 0 8px", textAlign: "right" }}>
                  第{index + 1}問 / 全{queue.length}問
                </p>
              )}
              <ExamFlow
                key={`${question.id}-${seq}`}
                question={question}
                dateKey={dateKey}
                onTerm={(w) => setActiveTerm((cur) => (cur === w ? null : w))}
                lessonOpen={lessonOpen}
                onToggleLesson={() => setLessonOpen((v) => !v)}
                onNextQuestion={nextQuestion}
                nextLabel={isSession ? (last ? "まとめの結果を見る" : "次の問題へ") : undefined}
                onResult={(o) => setOutcomes((prev) => [...prev, o])}
                onSaveFailure={() => setSaveFailed(true)}
                onToTop={toTop}
                onToNormal={toNormal}
              />
            </>
          )}
          {view === "summary" && (
            <ExamSummary
              questions={queue}
              outcomes={outcomes}
              saveFailed={saveFailed}
              onRetryMissed={(missed) => run(missed, true)}
              onRestart={() => show("start")}
              onToTop={toTop}
            />
          )}
        </div>
        <TermPopup term={activeTerm} onClose={() => setActiveTerm(null)} />
      </div>
    </div>
  );
}
