/**
 * 全肢判定エンジン(zenshi)。
 * 判定(○×) → 誤り箇所タップ → 理由選択 の三段。プロトタイプの play 画面(zenshi)と同一挙動。
 * 得点: ○肢=最大2点 / ×肢=最大3点(判定1 + 箇所1 + 理由1)。
 *
 * 解き終えた肢(explain フェーズ)には、その肢1件だけをお気に入りに登録する
 * ボタンを添える(論点まるごとではなく肢単位で「あとで出せる」ようにするため)。
 */
import { useEffect, useRef, useState } from "react";
import { storage, itemKey } from "@/lib/storage";
import { INK, CARD, AI_BLUE, SHU, GREEN, MUTED, LINE, SERIF, SANS, RADIUS } from "@/lib/tokens";
import { card } from "@/lib/gameStyles";
import { SceneCard } from "../SceneCard";
import { LessonAccordion } from "../LessonAccordion";
import { Eyebrow } from "../Eyebrow";
import { Stamp } from "../Stamp";
import { FavoriteButton } from "../FavoriteButton";
import { termify } from "../TermText";
import { FAVORITE_SAVE_ERROR } from "@/lib/storageErrors";
import type { EngineCommonProps } from "./types";

function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type Phase = "judge" | "locate" | "reason" | "explain";

export function ZenshiEngine({
  question,
  ci,
  preJudge,
  onTerm,
  lessonOpen,
  onToggleLesson,
  onComplete,
  nextLabel,
  onNext,
}: EngineCommonProps & {
  ci: number;
  /**
   * 本試験形式(#529)の②用。この肢の判定(○=true / ×=false)を**先に**済ませてあるとき
   * に渡す。判定の段階を飛ばして、判定の結果に応じた段階(誤り箇所 / 理由 / 解説)から
   * 始める。判定を誤っていた肢は、開いた時点で 0 点として完了する。
   * 渡さない(通常の出題)ときの挙動は変わらない。
   */
  preJudge?: boolean;
}) {
  const choice = question.choices![ci];

  // 判定を先に済ませてあるとき(本試験形式の②)は、判定の段階を飛ばす
  const initialPhase: Phase =
    preJudge === undefined
      ? "judge"
      : preJudge !== choice.correct
        ? "explain"
        : choice.correct
          ? "reason"
          : "locate";
  const [phase, setPhase] = useState<Phase>(initialPhase);
  const [judgePick, setJudgePick] = useState<boolean | null>(preJudge ?? null);
  const [locatePick, setLocatePick] = useState<number | null>(null);
  const [reasonPick, setReasonPick] = useState<number | null>(null);
  // 理由の並びは item ごとに固定(remount で切り替わる)
  const [shuffledReasons] = useState(() => shuffle(choice.reasons));

  // この肢のお気に入り登録状態。null=未ロード(engine は item ごとに remount される)
  const [favorited, setFavorited] = useState<boolean | null>(null);
  // お気に入りの保存に失敗したか(星だけ変わって保存されていない状態にしない・#473)
  const [favError, setFavError] = useState(false);
  useEffect(() => {
    let alive = true;
    const key = itemKey(question.id, ci);
    storage
      .getFavorites()
      .then((keys) => {
        if (alive) setFavorited(keys.includes(key));
      })
      .catch((e) => {
        console.error("[storage] getFavorites に失敗しました", e);
        if (alive) setFavorited(false);
      });
    return () => {
      alive = false;
    };
  }, [question.id, ci]);
  const toggleItemFavorite = () => {
    const key = itemKey(question.id, ci);
    storage
      .toggleFavorite(key)
      .then((keys) => {
        setFavorited(keys.includes(key));
        setFavError(false);
      })
      .catch((e) => {
        console.error("[storage] toggleFavorite に失敗しました", e);
        setFavError(true);
      });
  };

  const judged = judgePick !== null;
  const judgeCorrect = judgePick === choice.correct;

  // フェーズが進むと、押したボタン(判定・箇所・理由)自体が消えてフォーカスの
  // 行き場がなくなる。次に操作する要素へフォーカスを移し、キーボード操作で
  // ページ先頭から辿り直さずに済むようにする(#474)。マウス・タッチ操作では
  // :focus-visible の枠は出ない。
  const choiceCardRef = useRef<HTMLDivElement>(null);
  const reasonListRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const lessonRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const target =
      phase === "locate"
        ? choiceCardRef.current?.querySelector<HTMLButtonElement>(".seg-btn")
        : phase === "reason"
          ? reasonListRef.current?.querySelector<HTMLButtonElement>("button")
          : phase === "explain"
            ? nextRef.current
            : null;
    target?.focus();
  }, [phase]);

  // 理由選択で迷ったときの導線(#524)。30秒レッスンは肢カードより上にあり、閉じたまま
  // 気づかれにくい。開いたあと画面外に残らないよう、レッスンまでスクロールして見せる。
  // 採点には関係しない(レッスンはもともと出題中にいつでも開ける)。
  // 押したボタンは開いた直後に消えるので、フォーカスをレッスンの開閉ボタンへ移す
  // (キーボード操作でフォーカスが失われ、ページ先頭から辿り直しになるのを避ける・#474 と同じ扱い)
  const openLessonFromReason = () => {
    onToggleLesson();
    requestAnimationFrame(() => {
      lessonRef.current?.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true });
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      lessonRef.current?.scrollIntoView({
        block: "start",
        behavior: reduce ? "auto" : "smooth",
      });
    });
  };

  const finishChoice = (pts: number) => {
    onComplete({ pts, max: choice.correct ? 2 : 3 });
  };

  // 判定を先に済ませていて、その判定が誤りだった肢は、開いた時点で 0 点で完了する
  // (通常は判定ボタンを押した瞬間に完了する。画面を開くことが、その瞬間にあたる)。
  // 1回だけ呼ぶ(開発時の effect の二重実行でも二重に保存しない)
  const preJudgeMissDone = useRef(false);
  useEffect(() => {
    if (preJudge === undefined || preJudge === choice.correct) return;
    if (preJudgeMissDone.current) return;
    preJudgeMissDone.current = true;
    onComplete({ pts: 0, max: choice.correct ? 2 : 3 });
  }, [preJudge, choice.correct, onComplete]);

  const currentPts = () => {
    let pts = 0;
    if (judgePick === choice.correct) pts += 1;
    if (
      judgePick === choice.correct &&
      reasonPick !== null &&
      shuffledReasons[reasonPick]?.correct
    )
      pts += 1;
    if (!choice.correct && judgePick === false && locatePick === choice.wrongIndex) pts += 1;
    return pts;
  };

  const handleJudge = (pick: boolean) => {
    setJudgePick(pick);
    if (pick !== choice.correct) {
      finishChoice(0);
      setPhase("explain");
    } else if (choice.correct) {
      setPhase("reason");
    } else {
      setPhase("locate");
    }
  };

  const handleLocate = (i: number) => {
    setLocatePick(i);
    setPhase("reason");
  };

  const handleReason = (i: number) => {
    setReasonPick(i);
    let pts = 1; // 判定は正解済み
    if (!choice.correct && locatePick === choice.wrongIndex) pts += 1;
    if (shuffledReasons[i].correct) pts += 1;
    finishChoice(pts);
    setPhase("explain");
  };

  const explainTitle = !judgeCorrect
    ? `判定ミス。この肢は「${choice.correct ? "正しい" : "誤り"}」でした。`
    : reasonPick !== null && shuffledReasons[reasonPick]?.correct
      ? choice.correct
        ? "根拠まで正解。完璧です。"
        : "理由まで正解。完璧です。"
      : choice.correct
        ? "判定は正解。ただし根拠が違いました。"
        : "判定は正解。ただし理由が違いました。";

  // 読み上げ用の結果通知(#474)。画面上の結果欄はフェーズごとに付け替わるため、
  // 常に置いてある1つの live region の文言を差し替えて確実に読ませる
  const announce =
    phase === "locate"
      ? "お見事、この肢は誤りです。上の文から、誤っている箇所を選んでください。"
      : phase === "reason"
        ? choice.correct
          ? "判定正解。この肢は「正しい」。なぜ正しいと言えるのか、根拠を選んでください。"
          : `${locatePick === choice.wrongIndex ? "箇所も正解。" : "箇所は不正解。"}なぜ誤りなのか、理由を選んでください。`
        : phase === "explain"
          ? `${explainTitle} ${currentPts()}点(${choice.correct ? 2 : 3}点満点)。`
          : "";

  return (
    <>
      <p role="status" className="sr-only">
        {announce}
      </p>
      <SceneCard question={question} onTerm={onTerm} />
      <div ref={lessonRef} style={{ scrollMarginTop: 12 }}>
        <LessonAccordion
          lesson={question.lesson}
          open={lessonOpen}
          onToggle={onToggleLesson}
          onTerm={onTerm}
        />
      </div>

      {/* 肢カード */}
      <div
        ref={choiceCardRef}
        className="fade-up"
        key={`${question.id}-${ci}`}
        style={{ ...card, padding: "20px 22px", position: "relative", marginBottom: 16 }}
      >
        <Eyebrow>肢 {ci + 1}</Eyebrow>
        <p style={{ fontFamily: SERIF, fontSize: 17, lineHeight: 2.05, margin: "10px 0 4px" }}>
          {/* 判定スタンプ(右上に absolute 配置)の下に1行目が潜らないよう、右上に余白を取る(#479)。
              判定前から取っておき、スタンプが出た瞬間に行の折り返しが変わらないようにする。
              幅=回転後のスタンプの張り出し約54px+隙間、高さ=1行目だけにかかる値(行の高さ約35px未満) */}
          <span aria-hidden="true" style={{ float: "right", width: 58, height: 28 }} />
          {choice.segments.map((seg, i) => {
            const tappable = phase === "locate";
            const revealed = phase === "reason" || phase === "explain";
            const isWrongSeg = !choice.correct && i === choice.wrongIndex;
            const picked = locatePick === i;
            let styleSeg: React.CSSProperties = {};
            if (tappable) {
              // 区切りごとに下地と隙間をつけ、どこまでが1つのタップ単位かを見せる
              // (下地色・ホバーは globals.css の .seg-btn)
              styleSeg = {
                borderBottom: `2px dotted ${AI_BLUE}`,
                borderRadius: 4,
                cursor: "pointer",
                padding: "1px 3px",
                margin: "0 3px 4px 0",
              };
            }
            if (revealed && judgePick === false && !choice.correct) {
              if (isWrongSeg)
                styleSeg = {
                  background: "rgba(191,59,51,0.14)",
                  borderBottom: `2px solid ${SHU}`,
                  padding: "1px 1px",
                };
              else if (picked)
                styleSeg = { background: "rgba(51,85,126,0.12)", padding: "1px 1px" };
            }
            return tappable ? (
              <button
                key={i}
                className="seg-btn"
                onClick={() => handleLocate(i)}
                // border の一括指定は styleSeg より前に置く。後ろに置くと、
                // オブジェクトのキー順で borderBottom(点線)が打ち消される(#469)
                style={{
                  border: "none",
                  ...styleSeg,
                  font: "inherit",
                  color: "inherit",
                  textAlign: "left",
                  lineHeight: "inherit",
                }}
              >
                {seg}
              </button>
            ) : (
              <span key={i} style={styleSeg}>
                {termify(seg, onTerm)}
              </span>
            );
          })}
        </p>

        {judged && (
          <div style={{ position: "absolute", top: 8, right: 14 }}>
            <Stamp text={judgePick ? "正" : "誤"} color={judgeCorrect ? SHU : MUTED} small />
          </div>
        )}
      </div>

      {/* フェーズ別 UI */}
      {phase === "judge" && (
        <div style={{ display: "flex", gap: 12 }}>
          <button
            onClick={() => handleJudge(true)}
            style={{
              flex: 1,
              padding: "18px 0",
              fontSize: 18,
              letterSpacing: 2,
              fontFamily: SERIF,
              fontWeight: 700,
              background: CARD,
              color: INK,
              border: `2px solid ${INK}`,
              borderRadius: RADIUS,
              cursor: "pointer",
            }}
          >
            ◯ 正しい
          </button>
          <button
            onClick={() => handleJudge(false)}
            style={{
              flex: 1,
              padding: "18px 0",
              fontSize: 18,
              letterSpacing: 2,
              fontFamily: SERIF,
              fontWeight: 700,
              background: CARD,
              color: SHU,
              border: `2px solid ${SHU}`,
              borderRadius: RADIUS,
              cursor: "pointer",
            }}
          >
            ✕ 誤り
          </button>
        </div>
      )}

      {phase === "locate" && (
        <div className="fade-up" style={{ ...card, borderLeft: `4px solid ${SHU}` }}>
          <b style={{ fontSize: 14 }}>お見事、この肢は誤りです。</b>
          <p style={{ fontSize: 13.5, margin: "6px 0 0", color: MUTED }}>
            では、<b style={{ color: INK }}>どこが誤っているか</b>
            、上の文の点線で区切られた語句から1つ選んでタップしてください。(+1点)
          </p>
        </div>
      )}

      {phase === "reason" && (
        <div className="fade-up">
          {choice.correct ? (
            <div style={{ ...card, borderLeft: `4px solid ${GREEN}`, marginBottom: 12 }}>
              <b style={{ fontSize: 14, color: GREEN }}>判定正解。この肢は「正しい」。</b>
              <p style={{ fontSize: 13.5, margin: "6px 0 0", color: MUTED }}>
                では、<b style={{ color: INK }}>なぜ正しいと言えるのか</b>、根拠を選んでください。(+1点)
                <br />
                <span style={{ fontSize: 12 }}>
                  ※ 結論が合っていても根拠が違うと、少しひねられた瞬間に落ちます。
                </span>
              </p>
            </div>
          ) : (
            <div
              style={{
                ...card,
                borderLeft: `4px solid ${locatePick === choice.wrongIndex ? GREEN : SHU}`,
                marginBottom: 12,
              }}
            >
              <b style={{ fontSize: 14, color: locatePick === choice.wrongIndex ? GREEN : SHU }}>
                {locatePick === choice.wrongIndex
                  ? "箇所も正解。(+1点)"
                  : "箇所は不正解。赤線部が誤りでした。"}
              </b>
              <p style={{ fontSize: 13.5, margin: "6px 0 0", color: MUTED }}>
                仕上げです。<b style={{ color: INK }}>なぜ誤りなのか</b>、理由を選んでください。(+1点)
              </p>
            </div>
          )}
          {!lessonOpen && (
            <button
              onClick={openLessonFromReason}
              style={{
                display: "block",
                minHeight: 44,
                margin: "0 0 4px",
                padding: "0 4px",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: SANS,
                fontSize: 13,
                fontWeight: 700,
                color: AI_BLUE,
                textDecoration: "underline",
              }}
            >
              迷ったら、30秒レッスンを開く
            </button>
          )}
          <div ref={reasonListRef} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {shuffledReasons.map((r, i) => (
              <button
                key={i}
                className="opt-btn"
                onClick={() => handleReason(i)}
                style={{
                  textAlign: "left",
                  padding: "13px 16px",
                  fontSize: 14,
                  lineHeight: 1.7,
                  background: CARD,
                  border: `1.5px solid ${LINE}`,
                  borderRadius: RADIUS,
                  cursor: "pointer",
                  color: INK,
                  fontFamily: SANS,
                }}
              >
                {r.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {phase === "explain" && (
        <div className="fade-up">
          <div
            style={{
              ...card,
              borderLeft: `4px solid ${judgeCorrect ? GREEN : SHU}`,
              marginBottom: 12,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <b style={{ fontSize: 15, color: judgeCorrect ? GREEN : SHU }}>
                {explainTitle}
              </b>
              <div style={{ display: "flex", alignItems: "center", gap: 4, flexShrink: 0 }}>
                <span
                  style={{
                    fontFamily: SERIF,
                    fontWeight: 800,
                    fontSize: 18,
                    color: INK,
                    whiteSpace: "nowrap",
                  }}
                >
                  +{currentPts()}
                  <span style={{ fontSize: 12, color: MUTED }}>/{choice.correct ? 2 : 3}点</span>
                </span>
              </div>
            </div>
            {favorited !== null && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  columnGap: 4,
                  margin: "0 0 8px -8px",
                }}
              >
                <FavoriteButton
                  size="sm"
                  showLabel
                  active={favorited}
                  onClick={toggleItemFavorite}
                />
                {favorited && (
                  <span style={{ fontSize: 12, color: INK, marginLeft: 8 }}>
                    検地帳の「お気に入り」から出題できます
                  </span>
                )}
              </div>
            )}
            {favError && (
              <p role="alert" style={{ fontSize: 12.5, margin: "0 0 8px", color: SHU }}>
                {FAVORITE_SAVE_ERROR}
              </p>
            )}
            {reasonPick !== null && !shuffledReasons[reasonPick]?.correct && (
              <p style={{ fontSize: 13, margin: "0 0 8px", color: MUTED }}>
                正しい{choice.correct ? "根拠" : "理由"}:{" "}
                <span style={{ color: INK }}>
                  {termify(
                    (choice.reasons.find((r) => r.correct) ?? { text: "" }).text,
                    onTerm,
                  )}
                </span>
              </p>
            )}
            <p style={{ fontSize: 14, lineHeight: 1.9, margin: 0 }}>
              {termify(choice.explanation, onTerm)}
            </p>
          </div>
          <button
            ref={nextRef}
            onClick={onNext}
            style={{
              width: "100%",
              padding: "15px 0",
              fontSize: 16,
              fontWeight: 700,
              fontFamily: SERIF,
              letterSpacing: 3,
              color: CARD,
              background: INK,
              border: "none",
              borderRadius: RADIUS,
              cursor: "pointer",
            }}
          >
            {nextLabel}
          </button>
        </div>
      )}
    </>
  );
}
