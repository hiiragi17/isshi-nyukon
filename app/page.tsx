"use client";

/**
 * トップページ = 検地帳ダッシュボード(T6)。
 * reference/design/dashboard-final.html の 2a「検地帳×集印」を移植したもの。
 *
 * 構成:
 *  - 本日の召喚状 : lib/srs の buildSummonQueue(全件履歴から SRS キュー)で駆動。
 *    「開廷する」で、キュー先頭の10肢(DAILY_SUMMON_SIZE)を /play?items=... に渡して
 *    セッションを自動開始する。本日の召喚状の全件は補助ボタンから始められる。
 *  - 検地帳マトリクス : 分野(カテゴリ)×論点(問題)を 6 列固定で一望する。
 *    セルの色は論点の習熟(完璧=朱 / 学習中=藍 / 未着手=白)。
 *  - 集印カウンタ : 完璧に到達した論点の数 / 全論点。
 *  - 選択セル詳細 : 実データ(正答肢数・最終審理日・弱点肢数)を表示し、再審理を始める。
 *  - 朱印スタンプ演出 : 完璧論点の詳細で「完」印を押す。直前のセッションで新たに
 *    完璧到達した論点(/play から ?stamped= で受け取る)はマトリクス上でも印が押される。
 *
 * データは StorageAdapter(lib/storage)経由の全件履歴のみで駆動する(モックなし)。
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { QUESTIONS } from "@/data/questions";
import { READINGS } from "@/data/readings";
import type { Attempt, QuestionAttempt } from "@/types";
import { storage, latestByItem, itemKey, parseItemKey } from "@/lib/storage";
import { loadAttempts, loadQuestionAttempts } from "@/lib/attempts";
import { examStats } from "@/lib/exam-stats";
import { itemCountOf, itemKeysForTopic } from "@/lib/items";
import {
  topicProgress,
  groupTopicProgress,
  type TopicProgress,
} from "@/lib/progress";
import { buildSummonQueue, type SrsItemState } from "@/lib/srs";
import { byCategoryPriority, byTopicPriority } from "@/lib/categories";
import { isMenjoTopic, MENJO_LABEL } from "@/lib/menjo";
import {
  INK,
  CARD,
  AI_BLUE,
  SHU,
  MUTED,
  LINE,
  SERIF,
  SANS,
  RADIUS,
  INK_SUB,
  INK_DOTTED,
  DUE_URGENT,
} from "@/lib/tokens";
import { page, col, outlineButton } from "@/lib/gameStyles";
import { Eyebrow } from "@/components/Eyebrow";
import { GrowthChart } from "@/components/GrowthChart";
import { ExamStatsCard } from "@/components/ExamStatsCard";
import { BackupPanel } from "@/components/BackupPanel";
import { DisclaimerFooter } from "@/components/DisclaimerFooter";
import { FavoriteButton } from "@/components/FavoriteButton";
import { ATTEMPTS_LOAD_ERROR, FAVORITE_SAVE_ERROR } from "@/lib/storageErrors";

/** SRS キューの対象 = 全問題の全肢 */
const ALL_TARGETS = QUESTIONS.flatMap((q) =>
  Array.from({ length: itemCountOf(q) }, (_, ci) => ({
    questionId: q.id,
    choiceIndex: ci,
  })),
);

/** questionId → QUESTIONS の添字 */
const ID_TO_INDEX = new Map(QUESTIONS.map((q, i) => [q.id, i] as const));

/**
 * 論点(topicId)ごとの QUESTIONS 添字グループ。頻出論点の2周目(同じ topicId)は
 * 検地帳マトリクスで1マスにまとめる(Issue #165)。同じ topicId のバリアントは
 * 同じ category を持つ前提(2周目は同じ分野フォルダに追加する運用のため)。
 * キーの並びは QUESTIONS の出現順(= topicId の初出順)。
 */
const TOPIC_ID_TO_QIS = new Map<string, number[]>();
QUESTIONS.forEach((q, qi) => {
  const tid = q.topicId ?? q.id;
  const g = TOPIC_ID_TO_QIS.get(tid);
  if (g) g.push(qi);
  else TOPIC_ID_TO_QIS.set(tid, [qi]);
});
const TOPIC_IDS = [...TOPIC_ID_TO_QIS.keys()];

/** 全論点数(topicId のユニーク数)。集印カウンタの分母に使う */
const TOTAL_TOPICS = TOPIC_IDS.length;

/** カテゴリ(分野)の優先度順。マトリクスの行順に使う(QUESTIONS の添字順とは独立) */
const FIELDS = [...new Set(QUESTIONS.map((q) => q.category))]
  .sort(byCategoryPriority)
  .map((name) => ({
    name,
    topics: TOPIC_IDS.filter(
      (tid) => QUESTIONS[TOPIC_ID_TO_QIS.get(tid)![0]].category === name,
    )
      .sort(byTopicPriority)
      .map((topicId) => ({ topicId, qis: TOPIC_ID_TO_QIS.get(topicId)! })),
  }));

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * 召喚状の「開廷する」で1回に出題する肢数(#471)。
 * 1セッション5〜10分の想定に合わせ、キュー(弱点 > 期限切れ > 未着手)の先頭から
 * この数だけ取る。本日の召喚状の全件(summonList)は補助ボタン「全N肢をまとめて審理」
 * から始められる。全件の範囲は変更前の主ボタンと同じで、期限前の完璧(later)は含まない。
 */
const DAILY_SUMMON_SIZE = 10;

/** 宅建試験(10月第3日曜)までの残日数。過ぎていれば翌年ぶんを見る */
function daysUntilExam(now: Date): number {
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const thirdSunOfOct = (year: number) => {
    const oct1 = new Date(year, 9, 1);
    const firstSun = 1 + ((7 - oct1.getDay()) % 7);
    return new Date(year, 9, firstSun + 14);
  };
  let exam = thirdSunOfOct(now.getFullYear());
  if (exam.getTime() < startOfDay.getTime())
    exam = thirdSunOfOct(now.getFullYear() + 1);
  return Math.round((exam.getTime() - startOfDay.getTime()) / DAY_MS);
}

/** ISO 日時から「本日 / 1日前 / N日前」の相対表記を作る */
function agoLabel(iso: string | null, now: Date): string {
  if (!iso) return "—";
  const days = Math.floor((now.getTime() - new Date(iso).getTime()) / DAY_MS);
  if (days <= 0) return "本日";
  if (days === 1) return "1日前";
  return `${days}日前`;
}

export default function Home() {
  const router = useRouter();
  // null = 未ロード(SSR / 初回)。ロード後に配列が入る(時刻依存の表示はロード後だけ)
  // 集計に使うのは、問題の版番号が現在の問題データと合う記録だけ(lib/attempts・#592)
  const [attempts, setAttempts] = useState<Attempt[] | null>(null);
  // 保存されている全件(版が合わない記録も含む)。控えに書き出す中身があるかの判定に使う
  const [storedAttempts, setStoredAttempts] = useState<Attempt[]>([]);
  // 本試験形式の問題単位の記録(版番号が合うものだけ)。null=未ロード・読み込み失敗
  const [questionAttempts, setQuestionAttempts] = useState<QuestionAttempt[] | null>(null);
  // 成績の読み込みに失敗したか。失敗時は「記録ゼロ」と同じ表示にせず、別の案内を出す(#473)
  const [loadError, setLoadError] = useState(false);
  // お気に入りの保存に失敗したときの案内(選択中の論点詳細に出す)
  const [favError, setFavError] = useState<string | null>(null);
  // 初回の遊び方カードを閉じたか。保存はしない(成績0件のあいだだけ出るため、閉じた状態は
  // 1回でも解けば不要になる。ストレージに持つ状態を増やさない)
  const [introClosed, setIntroClosed] = useState(false);
  const [sel, setSel] = useState<string | null>(null);
  const [stampedIds, setStampedIds] = useState<Set<string>>(new Set());
  // お気に入り登録した論点(topicId)。null=未ロード
  const [favorites, setFavorites] = useState<string[] | null>(null);
  // お気に入りを読み込めなかった(または復元後に読み直せなかった)か。
  // 失敗時の favorites は空配列に縮退するため、「本当に0件」とは区別して控えに伝える(#507)
  const [favoritesError, setFavoritesError] = useState(false);
  // 選択マスの詳細パネル。タップ後にこの位置までスクロールさせる(#472)
  const detailRef = useRef<HTMLDivElement>(null);

  // 全件履歴をロード
  useEffect(() => {
    let alive = true;
    loadAttempts(storage, QUESTIONS)
      .then(({ all, current }) => {
        if (!alive) return;
        setAttempts(current);
        setStoredAttempts(all);
      })
      .catch((e) => {
        console.error("[storage] getAttempts に失敗しました", e);
        if (alive) {
          setLoadError(true);
          setAttempts([]);
        }
      });
    return () => {
      alive = false;
    };
  }, []);

  // 本試験形式の記録をロード(失敗しても他の表示は出す。2軸の欄だけ出さない)
  useEffect(() => {
    let alive = true;
    loadQuestionAttempts(storage, QUESTIONS)
      .then(({ current }) => {
        if (alive) setQuestionAttempts(current);
      })
      .catch((e) => {
        console.error("[storage] getQuestionAttempts に失敗しました", e);
      });
    return () => {
      alive = false;
    };
  }, []);

  // お気に入りをロード
  useEffect(() => {
    let alive = true;
    storage
      .getFavorites()
      .then((ids) => {
        if (alive) setFavorites(ids);
      })
      .catch((e) => {
        console.error("[storage] getFavorites に失敗しました", e);
        if (alive) {
          setFavorites([]);
          setFavoritesError(true);
        }
      });
    return () => {
      alive = false;
    };
  }, []);

  // 論点まるごと(全肢)のお気に入り登録/解除。読み込み・反転・保存を Adapter 側の
  // 1呼び出しにまとめることで、手元にキャッシュした古い一覧から次の値を組み立てて
  // 上書き保存する事故を防ぐ(Codex / CodeRabbit レビュー指摘・PR #255)。
  // 肢を1つだけお気に入りにしたいときは play 中(ZenshiEngine の explain フェーズ)で行う。
  const toggleTopicFavorite = (topicId: string) => {
    storage
      .toggleFavorites(itemKeysForTopic(topicId, QUESTIONS))
      .then((keys) => {
        setFavorites(keys);
        setFavError(null);
      })
      .catch((e) => {
        console.error("[storage] toggleFavorites に失敗しました", e);
        setFavError(FAVORITE_SAVE_ERROR);
      });
  };

  // 控えからの復元後に全件履歴とお気に入りを読み直して画面へ反映する
  const reloadAttempts = () => {
    loadAttempts(storage, QUESTIONS)
      .then(({ all, current }) => {
        setAttempts(current);
        setStoredAttempts(all);
      })
      .catch((e) => {
        console.error("[storage] getAttempts に失敗しました", e);
        setLoadError(true);
      });
    loadQuestionAttempts(storage, QUESTIONS)
      .then(({ current }) => setQuestionAttempts(current))
      .catch((e) => {
        console.error("[storage] getQuestionAttempts に失敗しました", e);
        // 画面に残っている値は復元前のもの
        setQuestionAttempts(null);
      });
    storage
      .getFavorites()
      .then((ids) => {
        setFavorites(ids);
        setFavoritesError(false);
      })
      .catch((e) => {
        console.error("[storage] getFavorites に失敗しました", e);
        // 画面に残っている一覧は復元前のもの。控えには含めない
        setFavoritesError(true);
      });
  };

  // マスを選んだら、詳細パネル(論点名・審理ボタン)が画面内に入るまでスクロールする。
  // 詳細はタップした分野のグリッド直下に出るが、マスの多い分野(宅建業法は5段)では
  // それでも画面外になり、タップの反応が見えなかった(#472)。
  // 既に見えていれば動かさない(block: "nearest")。動きを減らす設定では即時に移動する。
  useEffect(() => {
    if (sel === null) return;
    const el = detailRef.current;
    if (!el) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
  }, [sel]);

  // 直前のセッションで新たに完璧到達した論点(/play → ?stamped=)を受け取り、印を押す
  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("stamped");
    if (!raw) return;
    // URL は SSR 時に読めない外部の値。初期 state に入れると hydration が食い違うため、
    // マウント後に一度だけ取り込む
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStampedIds(new Set(raw.split(",").filter(Boolean)));
    window.history.replaceState(null, "", window.location.pathname);
  }, []);

  const now = useMemo(() => new Date(), []);
  const latest = useMemo(
    () => latestByItem(attempts ?? []),
    [attempts],
  );

  /** 論点(問題)1件の習熟統計を実データから導く(集計本体は lib/progress) */
  const topicStat = (qi: number): TopicProgress =>
    topicProgress(QUESTIONS[qi], (ci) =>
      latest.get(itemKey(QUESTIONS[qi].id, ci)),
    );

  /**
   * 論点グループ(topicId が同じ QUESTIONS 添字の集まり)の習熟統計。
   * 頻出論点の2周目があるマスは、両バリアントの統計を畳み込んで1マス分にする
   * (Issue #165)。
   */
  const groupStat = (qis: number[]): TopicProgress =>
    groupTopicProgress(qis.map(topicStat));

  /**
   * 問題1件ぶんの肢(itemKey)から、st(習熟統計)の水準に応じて出題対象を選ぶ。
   * 弱点優先 → 未着手 → 全肢。st は呼び出し側が渡す(単体論点なら topicStat、
   * 論点グループなら groupStat)ことで、グループの再審理を「グループ全体の水準」で
   * 統一的に判定できるようにする(Issue #165 レビュー指摘: 個々のバリアントの水準で
   * 判定すると、片方が完璧なだけで既に完璧な肢まで再出題に混ざってしまう)。
   */
  const pickSessionKeys = (qi: number, st: TopicProgress): string[] => {
    const q = QUESTIONS[qi];
    const n = itemCountOf(q);
    const pick: number[] = [];
    for (let ci = 0; ci < n; ci++) {
      const a = latest.get(itemKey(q.id, ci));
      const isWeak = a ? a.pts < a.max : false;
      const isUntried = !a;
      if (st.level === 1 && st.weak > 0) {
        if (isWeak) pick.push(ci);
      } else if (st.level === 1) {
        if (isUntried) pick.push(ci);
      } else {
        pick.push(ci); // 未着手・完璧はすべて
      }
    }
    return pick.map((ci) => itemKey(q.id, ci));
  };

  /**
   * 論点グループの再審理で出題する肢(itemKey)。グループ全体の水準(groupStat)で
   * 判定し、バリアントごとに連結する(個々のバリアントの水準では判定しない)。
   */
  const groupSessionKeys = (qis: number[]): string[] => {
    const st = groupStat(qis);
    return qis.flatMap((qi) => pickSessionKeys(qi, st));
  };

  const goPlay = (keys: string[]) => {
    if (keys.length) router.push(`/play?items=${keys.join(",")}`);
  };

  /* ---------- 本日の召喚状(SRS キュー) ---------- */
  const queue = useMemo(
    () => buildSummonQueue(ALL_TARGETS, attempts ?? [], now),
    [attempts, now],
  );
  // 本日やるべき肢 = later(まだ期限前の完璧)以外。無ければ全キューにフォールバック
  const summonList = useMemo(() => {
    const actionable = queue.filter((s) => s.bucket !== "later");
    return actionable.length ? actionable : queue;
  }, [queue]);
  const summonKeys = summonList.map((s) => itemKey(s.questionId, s.choiceIndex));
  // 本日分 = キュー先頭の DAILY_SUMMON_SIZE 肢。一覧の表示もこの範囲で組む
  const todayKeys = summonKeys.slice(0, DAILY_SUMMON_SIZE);
  // 論点ごとにまとめる(キュー順=切迫順を保つ)
  const summonGroups = useMemo(() => {
    const seen = new Map<string, { head: SrsItemState; count: number }>();
    const order: string[] = [];
    for (const s of summonList.slice(0, DAILY_SUMMON_SIZE)) {
      const g = seen.get(s.questionId);
      if (g) g.count++;
      else {
        seen.set(s.questionId, { head: s, count: 1 });
        order.push(s.questionId);
      }
    }
    return order.map((qid) => ({ qid, ...seen.get(qid)! }));
  }, [summonList]);

  const dueLabel = (s: SrsItemState): { text: string; color: string } => {
    if (s.bucket === "weak") return { text: "要復習", color: DUE_URGENT };
    if (s.bucket === "due") return { text: "本日中", color: DUE_URGENT };
    if (s.bucket === "new") return { text: "未着手", color: INK_SUB };
    const days = s.dueAt
      ? Math.max(0, Math.ceil((new Date(s.dueAt).getTime() - now.getTime()) / DAY_MS))
      : 0;
    return { text: `あと${days}日`, color: INK_SUB };
  };

  /* ---------- 集印カウンタ ---------- */
  const sealCount = TOPIC_IDS.reduce(
    (n, tid) => n + (groupStat(TOPIC_ID_TO_QIS.get(tid)!).level === 2 ? 1 : 0),
    0,
  );

  const loaded = attempts !== null;
  /** 選択中のマス(topicId)に属する QUESTIONS 添字群(未選択なら null) */
  const selQis = sel === null ? null : (TOPIC_ID_TO_QIS.get(sel) ?? null);

  /**
   * 選択したマスの詳細(論点名・成績・審理ボタン)。
   * マトリクスの一番下ではなく、タップした分野のグリッド直下に差し込む
   * (先頭分野をタップしたとき、画面外まで下がって反応が見えなくなるのを避ける)。
   * qis は同じ topicId のバリアント(頻出論点の2周目)をすべて含む。
   */
  const renderTopicDetail = (qis: number[]) => {
    const q = QUESTIONS[qis[0]];
    const st = groupStat(qis);
    const ago = agoLabel(st.lastAt, now);
    let detail: string;
    let action: string;
    if (st.level === 0) {
      detail = "未着手 — まだ一度も審理していません。";
      action = `初審理する(${st.n}肢)`;
    } else if (st.level === 2) {
      detail = `完璧 — 全${st.n}肢を最新で正解。最終審理 ${ago}。`;
      action = `確認審理する(${st.n}肢)`;
    } else {
      detail = `学習中 — 完璧 ${st.perfect}/${st.n}肢・最終審理 ${ago}。`;
      action =
        st.weak > 0 ? `弱点 ${st.weak}肢を再審理` : `残り ${st.untried}肢を審理`;
    }
    return (
      <div
        ref={detailRef}
        className="fade-up"
        style={{
          background: INK,
          color: CARD,
          borderRadius: RADIUS,
          padding: "14px 16px",
          marginTop: 10,
          // スクロールで画面下端にぴったり付かないよう、少し余白を残す
          scrollMarginBottom: 16,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 12,
          }}
        >
          <div>
            <div style={{ fontSize: 11, letterSpacing: 2.5, color: INK_SUB }}>
              {q.category} · {q.law}
              {isMenjoTopic(q.topicId ?? q.id) && ` · ${MENJO_LABEL}科目`}
            </div>
            <div
              style={{
                fontFamily: SERIF,
                fontSize: 16,
                fontWeight: 800,
                marginTop: 2,
              }}
            >
              {q.topic}
            </div>
            <div style={{ fontSize: 12, color: INK_SUB, marginTop: 4 }}>
              {detail}
            </div>
          </div>
          {st.level === 2 && (
            <div
              key={q.id}
              className="stamp-in"
              aria-hidden="true"
              style={{
                flexShrink: 0,
                width: 44,
                height: 44,
                borderRadius: "50%",
                border: `2.5px solid ${SHU}`,
                color: SHU,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: SERIF,
                fontWeight: 800,
                fontSize: 16,
                transform: "rotate(-12deg)",
                background: "rgba(251,250,247,0.92)",
              }}
            >
              完
            </div>
          )}
        </div>
        {favorites !== null && (
          <div style={{ marginTop: 8 }}>
            <FavoriteButton
              active={itemKeysForTopic(q.topicId ?? q.id, QUESTIONS).every(
                (k) => favorites.includes(k),
              )}
              onClick={() => toggleTopicFavorite(q.topicId ?? q.id)}
              inactiveColor={INK_SUB}
            />
            {favError && (
              <p
                role="alert"
                style={{
                  margin: "6px 0 0",
                  fontSize: 12,
                  lineHeight: 1.7,
                  color: DUE_URGENT,
                }}
              >
                {favError}
              </p>
            )}
          </div>
        )}
        {/* 未着手で読み物がある論点は「先に読む」を主導線(朱)にし、解くのは副(輪郭)にする(#521)。
            それ以外は今まで通り、解くが主・読むが副 */}
        {(() => {
          const topicId = q.topicId ?? q.id;
          const hasReading = READINGS.has(topicId);
          const readFirst = st.level === 0 && hasReading;
          const primary = {
            width: "100%",
            minHeight: 44,
            fontWeight: 700,
            fontFamily: SERIF,
            color: CARD,
            background: SHU,
            border: "none",
            borderRadius: RADIUS,
            cursor: "pointer",
          } as const;
          const secondary = {
            ...primary,
            background: "transparent",
            border: `1px solid ${INK_DOTTED}`,
          } as const;
          const playButton = (
            <button
              onClick={() => goPlay(groupSessionKeys(qis))}
              style={{
                ...(readFirst ? secondary : primary),
                marginTop: readFirst ? 8 : 10,
                fontSize: readFirst ? 12.5 : 13.5,
                letterSpacing: readFirst ? 2 : 3,
              }}
            >
              {action}
            </button>
          );
          const readButton = hasReading && (
            <button
              onClick={() => router.push(`/learn/${topicId}`)}
              style={{
                ...(readFirst ? primary : secondary),
                marginTop: readFirst ? 10 : 8,
                fontSize: readFirst ? 13.5 : 12.5,
                letterSpacing: readFirst ? 3 : 2,
              }}
            >
              {readFirst ? "先に読む(参考書モード)" : "この分野を読む(参考書モード)"}
            </button>
          );
          return readFirst ? (
            <>
              {readButton}
              {playButton}
            </>
          ) : (
            <>
              {playButton}
              {readButton}
            </>
          );
        })()}
      </div>
    );
  };

  return (
    <div style={page}>
      <div style={col}>
        {/* ブランド */}
        <div style={{ textAlign: "center", margin: "24px 0 20px" }}>
          <Eyebrow>宅建・全肢一問一答</Eyebrow>
          <h1
            style={{
              fontFamily: SERIF,
              fontSize: 38,
              fontWeight: 800,
              margin: "10px 0 6px",
              letterSpacing: 6,
            }}
          >
            一肢入魂
          </h1>
          <p style={{ color: MUTED, fontSize: 12.5, margin: 0, lineHeight: 1.9 }}>
            全部の肢に、理由をつけて決着をつける。
          </p>
        </div>

        {/* 成績ヘッダー(集印・試験まで) */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: 12,
          }}
        >
          <div
            style={{
              fontFamily: SERIF,
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: 2,
            }}
          >
            成績
          </div>
          <div
            style={{
              display: "flex",
              gap: 14,
              fontSize: 12,
              color: MUTED,
              alignItems: "baseline",
            }}
          >
            <span>
              集印{" "}
              <b style={{ fontFamily: SERIF, color: SHU, fontSize: 15 }}>
                {loaded && !loadError ? sealCount : "—"}
              </b>
              /{TOTAL_TOPICS}
            </span>
            <span>
              試験まで{" "}
              <b style={{ fontFamily: SERIF, color: SHU, fontSize: 15 }}>
                {daysUntilExam(now)}
              </b>{" "}
              日
            </span>
          </div>
        </div>
        <p
          style={{
            margin: "-6px 0 12px",
            fontSize: 11.5,
            color: MUTED,
            lineHeight: 1.8,
          }}
        >
          集印 = 完璧にした論点の数
        </p>

        {!loaded ? (
          <div
            style={{
              color: MUTED,
              fontSize: 13,
              textAlign: "center",
              padding: "40px 0",
            }}
          >
            成績を読み込んでいます…
          </div>
        ) : loadError ? (
          // 読み込み失敗。記録ゼロと同じ表示(全マス未着手・「まだ記録がありません」)に
          // すると、記録が消えたと誤解させる。召喚状・検地帳・成長グラフ・控えは出さない
          // (控えの復元で、読めなかっただけの記録を上書きさせないため)。
          <>
            <div
              role="alert"
              style={{
                background: CARD,
                border: `1px solid ${LINE}`,
                borderLeft: `4px solid ${SHU}`,
                borderRadius: RADIUS,
                padding: "16px 18px",
                marginBottom: 12,
                fontSize: 13.5,
                lineHeight: 1.8,
              }}
            >
              {ATTEMPTS_LOAD_ERROR}
              <button
                onClick={() => window.location.reload()}
                style={{
                  ...outlineButton,
                  display: "block",
                  width: "100%",
                  minHeight: 44,
                  marginTop: 12,
                  fontSize: 14,
                  letterSpacing: 3,
                }}
              >
                ページを再読み込みする
              </button>
            </div>
            <button
              onClick={() => router.push("/play")}
              style={{
                ...outlineButton,
                width: "100%",
                minHeight: 48,
                marginBottom: 12,
                fontSize: 14,
                letterSpacing: 3,
              }}
            >
              範囲を選んで始める(少量モードも)
            </button>
          </>
        ) : (
          <>
            {/* 初回(成績0件)だけ出す遊び方。3段階の意味を、始める前に3行で伝える */}
            {attempts.length === 0 && !introClosed && (
              <div
                style={{
                  background: CARD,
                  border: `1px solid ${LINE}`,
                  borderLeft: `4px solid ${SHU}`,
                  borderRadius: RADIUS,
                  padding: "16px 18px",
                  marginBottom: 12,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Eyebrow>はじめに</Eyebrow>
                  <button
                    onClick={() => setIntroClosed(true)}
                    style={{
                      minHeight: 44,
                      margin: "-12px -10px -8px 0",
                      padding: "0 10px",
                      fontSize: 13,
                      letterSpacing: 2,
                      color: AI_BLUE,
                      background: "transparent",
                      border: "none",
                      fontFamily: SERIF,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    わかった
                  </button>
                </div>
                <div
                  style={{
                    fontFamily: SERIF,
                    fontWeight: 700,
                    fontSize: 15,
                    margin: "4px 0 8px",
                  }}
                >
                  全部の肢に、理由をつけて決着をつける
                </div>
                <ol
                  style={{
                    margin: 0,
                    paddingLeft: 20,
                    lineHeight: 1.9,
                    fontSize: 13.5,
                  }}
                >
                  <li>肢を読み、正しいか誤りかを判定する</li>
                  <li>誤りなら、誤っている箇所をタップする</li>
                  <li>なぜそう言えるのか、理由を選ぶ</li>
                </ol>
                <p
                  style={{
                    fontSize: 12.5,
                    color: MUTED,
                    margin: "8px 0 0",
                    lineHeight: 1.8,
                  }}
                >
                  勘で当たっても、理由が答えられなければ点は伸びません。知識ゼロでも大丈夫です。
                </p>
              </div>
            )}

            {/* 本日の召喚状 */}
            {summonGroups.length > 0 && (
              <div
                style={{
                  background: INK,
                  color: CARD,
                  borderRadius: RADIUS,
                  padding: "16px 18px",
                  marginBottom: 12,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                  }}
                >
                  <div
                    style={{ fontSize: 11, letterSpacing: 2.5, color: INK_SUB }}
                  >
                    本日の召喚状
                    <span style={{ letterSpacing: 0.5 }}>(今日の復習)</span>
                  </div>
                  <div style={{ fontSize: 11, color: INK_SUB }}>
                    忘却期限の近い順
                  </div>
                </div>
                <p
                  style={{
                    margin: "6px 0 0",
                    fontSize: 11.5,
                    color: INK_SUB,
                    lineHeight: 1.8,
                  }}
                >
                  前回失点した肢・忘れかけの肢・未着手の肢から、今日やるべき順に選んでいます。「開廷する」で出題が始まります。
                </p>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    marginTop: 8,
                  }}
                >
                  {summonGroups.slice(0, 3).map((g) => {
                    const qi = ID_TO_INDEX.get(g.qid)!;
                    const label = dueLabel(g.head);
                    return (
                      <div
                        key={g.qid}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          gap: 8,
                          borderBottom: `1px dotted ${INK_DOTTED}`,
                          paddingBottom: 6,
                        }}
                      >
                        <div
                          style={{
                            fontFamily: SERIF,
                            fontSize: 13.5,
                            fontWeight: 700,
                          }}
                        >
                          {QUESTIONS[qi].topic} — {g.count}肢
                        </div>
                        <div
                          style={{
                            fontSize: 11,
                            color: label.color,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {label.text}
                        </div>
                      </div>
                    );
                  })}
                </div>
                {summonGroups.length > 3 && (
                  <div style={{ fontSize: 11, color: INK_SUB, marginTop: 6 }}>
                    ほか {summonGroups.length - 3}論点
                  </div>
                )}
                <button
                  onClick={() => goPlay(todayKeys)}
                  style={{
                    width: "100%",
                    minHeight: 48,
                    marginTop: 12,
                    fontSize: 15,
                    fontWeight: 700,
                    fontFamily: SERIF,
                    letterSpacing: 4,
                    color: INK,
                    background: CARD,
                    border: "none",
                    borderRadius: RADIUS,
                    cursor: "pointer",
                  }}
                >
                  開廷する — 今日の{todayKeys.length}肢
                </button>
                {/* 本日の召喚状の全件をまとめて解きたいとき用の補助導線(主ボタンより控えめに) */}
                {summonKeys.length > todayKeys.length && (
                  <button
                    onClick={() => goPlay(summonKeys)}
                    style={{
                      width: "100%",
                      minHeight: 44,
                      marginTop: 8,
                      fontSize: 12.5,
                      fontWeight: 700,
                      fontFamily: SERIF,
                      letterSpacing: 2,
                      color: CARD,
                      background: "transparent",
                      border: `1px solid ${INK_DOTTED}`,
                      borderRadius: RADIUS,
                      cursor: "pointer",
                    }}
                  >
                    全{summonKeys.length}肢をまとめて審理
                  </button>
                )}
              </div>
            )}

            {/* お気に入り(あとで出したい肢だけの出題モード。肢単位で登録できる) */}
            {favorites !== null && favorites.length > 0 && (() => {
              // 壊れた/古い形式の itemKey や、削除済み問題を指す itemKey は捨てる
              const favItems = favorites
                .map((key) => {
                  const parsed = parseItemKey(key);
                  if (!parsed) return null;
                  const qi = ID_TO_INDEX.get(parsed.questionId);
                  if (qi === undefined) return null;
                  const q = QUESTIONS[qi];
                  if (parsed.choiceIndex < 0 || parsed.choiceIndex >= itemCountOf(q))
                    return null;
                  return { key, q };
                })
                .filter((v): v is { key: string; q: (typeof QUESTIONS)[number] } => v !== null);
              if (!favItems.length) return null;
              // 論点(topicId)単位でまとめて表示する。同じ論点の肢を複数登録していても
              // 見出しは1行にまとめ、件数(n肢)を添えて「全部ではない」ことがわかるようにする
              const favTopics = new Map<
                string,
                { q: (typeof QUESTIONS)[number]; count: number }
              >();
              for (const { q } of favItems) {
                const tid = q.topicId ?? q.id;
                const cur = favTopics.get(tid);
                if (cur) cur.count += 1;
                else favTopics.set(tid, { q, count: 1 });
              }
              return (
                <div
                  style={{
                    background: CARD,
                    border: `1px solid ${LINE}`,
                    borderRadius: RADIUS,
                    padding: "16px 18px",
                    marginBottom: 12,
                  }}
                >
                  <div style={{ fontSize: 11, letterSpacing: 2.5, color: MUTED }}>
                    お気に入り
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 6,
                      margin: "8px 0 12px",
                    }}
                  >
                    {[...favTopics.entries()].map(([topicId, { q, count }]) => (
                      <div
                        key={topicId}
                        style={{
                          fontFamily: SERIF,
                          fontSize: 13.5,
                          fontWeight: 700,
                        }}
                      >
                        {q.topic}
                        <span style={{ fontFamily: SANS, fontWeight: 400, color: MUTED, marginLeft: 8, fontSize: 11.5 }}>
                          {q.category} · {count}肢
                        </span>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => goPlay(favItems.map((it) => it.key))}
                    style={{
                      width: "100%",
                      minHeight: 48,
                      fontSize: 14,
                      fontWeight: 700,
                      fontFamily: SERIF,
                      letterSpacing: 3,
                      color: CARD,
                      background: SHU,
                      border: "none",
                      borderRadius: RADIUS,
                      cursor: "pointer",
                    }}
                  >
                    お気に入りだけ出題する({favItems.length}肢)
                  </button>
                </div>
              );
            })()}

            {/* 範囲を選んで始める(分野・論点選択 / 少量モードの入口) */}
            <button
              onClick={() => router.push("/play")}
              style={{
                ...outlineButton,
                width: "100%",
                minHeight: 48,
                marginBottom: 12,
                fontSize: 14,
                letterSpacing: 3,
              }}
            >
              範囲を選んで始める(少量モードも)
            </button>

            {/* 本試験形式(4肢を比べて選ぶ→全肢決着)で1問解く入口。通常の出題とは別画面で、
                そこから通常の出題へも戻れる(#643) */}
            <button
              onClick={() => router.push("/exam")}
              style={{
                ...outlineButton,
                width: "100%",
                minHeight: 48,
                marginBottom: 12,
                fontSize: 14,
                letterSpacing: 3,
              }}
            >
              本試験形式で解く(1問)
            </button>

            {/* 参考書モード(論点の読み物一覧)の入口。検地帳の論点詳細を経由しなくても入れる */}
            {READINGS.size > 0 && (
              <button
                onClick={() => router.push("/learn")}
                style={{
                  ...outlineButton,
                  width: "100%",
                  minHeight: 48,
                  marginBottom: 12,
                  fontSize: 14,
                  letterSpacing: 3,
                }}
              >
                参考書を読む
              </button>
            )}

            {/* 検地帳マトリクス(6列) */}
            <div
              style={{
                background: CARD,
                border: `1px solid ${LINE}`,
                borderRadius: RADIUS,
                padding: "16px 18px",
                marginBottom: 12,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: 10,
                  marginBottom: 12,
                  flexWrap: "wrap",
                }}
              >
                <div
                  style={{ fontSize: 11, letterSpacing: 2.5, color: MUTED }}
                >
                  検地帳 — 分野×論点
                  <span style={{ letterSpacing: 0.5 }}>(進み具合の一覧)</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    fontSize: 10.5,
                    color: MUTED,
                    alignItems: "center",
                  }}
                >
                  <LegendDot shape="circle" color={SHU} label="完璧" />
                  <LegendDot shape="square" color={AI_BLUE} label="学習中" />
                  <LegendDot
                    shape="square"
                    color={CARD}
                    border={LINE}
                    label="未着手"
                  />
                  <span>免 = {MENJO_LABEL}</span>
                </div>
              </div>

              <div
                style={{ display: "flex", flexDirection: "column", gap: 14 }}
              >
                {FIELDS.map((fd) => {
                  const stats = fd.topics.map((t) => groupStat(t.qis));
                  const done = stats.filter((s) => s.level === 2).length;
                  const learning = stats.filter((s) => s.level === 1).length;
                  return (
                    <div key={fd.name}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          marginBottom: 6,
                        }}
                      >
                        <div
                          style={{
                            fontFamily: SERIF,
                            fontSize: 13.5,
                            fontWeight: 700,
                          }}
                        >
                          {fd.name}
                        </div>
                        <div style={{ fontSize: 11, color: MUTED }}>
                          朱 {done} · 藍 {learning} / {fd.topics.length}
                        </div>
                      </div>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(6,1fr)",
                          gap: 6,
                        }}
                      >
                        {fd.topics.map(({ topicId, qis }) => {
                          const q = QUESTIONS[qis[0]];
                          const st = groupStat(qis);
                          const isSel = sel === topicId;
                          // 論点グループの完璧は全バリアント完璧が条件(groupStat)。
                          // 今回のセッションでどれか1バリアントが新規に完璧化しても、
                          // 他のバリアントが未完なら論点全体としては未完のまま。
                          const stamped =
                            st.level === 2 &&
                            qis.some((qi) => stampedIds.has(QUESTIONS[qi].id));
                          // 2周目があるマスは、バリアントごとの実際の水準を対角線で
                          // 塗り分ける(グループの水準だけだと「学習中」に丸められ、
                          // 2周目の存在自体が見えなくなるため)。1バリアントなら
                          // 従来どおりの単色。
                          const levelText = (lvl: 0 | 1 | 2) =>
                            lvl === 2 ? "完璧" : lvl === 1 ? "学習中" : "未着手";
                          const levelColor = (lvl: 0 | 1 | 2) =>
                            lvl === 2 ? SHU : lvl === 1 ? AI_BLUE : CARD;
                          const variantLevels = qis.map(
                            (qi) => topicStat(qi).level,
                          );
                          const hasUntriedVariant = variantLevels.some(
                            (lvl) => lvl === 0,
                          );
                          const variantColors = variantLevels.map(levelColor);
                          const bg =
                            variantColors.length > 1
                              ? `linear-gradient(135deg, ${variantColors
                                  .map((c, i) => {
                                    const from = (i * 100) / variantColors.length;
                                    const to = ((i + 1) * 100) / variantColors.length;
                                    return `${c} ${from}%, ${c} ${to}%`;
                                  })
                                  .join(", ")})`
                              : variantColors[0];
                          // 画面リーダーには色の対角線が伝わらないため、周ごとの
                          // 状態を読み上げテキストにも明示する(集約後の1語に
                          // 丸めない)。
                          const statusText =
                            variantLevels.length > 1
                              ? variantLevels
                                  .map(
                                    (lvl, i) =>
                                      `${i + 1}周目: ${levelText(lvl)}`,
                                  )
                                  .join("、")
                              : levelText(st.level);
                          // 5問免除科目の印(「免」)。読み上げ・ツールチップにも含める
                          const menjo = isMenjoTopic(topicId);
                          const cellLabel = menjo
                            ? `${q.topic}(${statusText}・${MENJO_LABEL})`
                            : `${q.topic}(${statusText})`;
                          return (
                            <button
                              key={topicId}
                              title={cellLabel}
                              aria-label={cellLabel}
                              onClick={() => {
                                setFavError(null);
                                setSel((cur) =>
                                  cur === topicId ? null : topicId,
                                );
                              }}
                              style={{
                                aspectRatio: "1",
                                minWidth: 0,
                                width: "100%",
                                borderRadius: st.level === 2 ? "50%" : 3,
                                background: bg,
                                border: isSel
                                  ? `2px solid ${INK}`
                                  : hasUntriedVariant
                                    ? `1px solid ${LINE}`
                                    : "1px solid transparent",
                                cursor: "pointer",
                                padding: 0,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                position: "relative",
                              }}
                            >
                              {menjo && (
                                <span
                                  aria-hidden="true"
                                  style={{
                                    position: "absolute",
                                    // 完了(円形)セルは角が塗りの外に出るため、円の内側上部に寄せる
                                    ...(st.level === 2
                                      ? {
                                          top: 6,
                                          left: "50%",
                                          transform: "translateX(-50%)",
                                        }
                                      : { top: 2, left: 3 }),
                                    fontFamily: SERIF,
                                    fontSize: 9,
                                    fontWeight: 800,
                                    lineHeight: 1,
                                    // 角(左上)は1つ目のバリアントの色で塗られる。円形(完了)は全面が朱
                                    color:
                                      st.level !== 2 && variantLevels[0] === 0
                                        ? MUTED
                                        : CARD,
                                  }}
                                >
                                  免
                                </span>
                              )}
                              {stamped ? (
                                <span
                                  className="stamp-in"
                                  style={{
                                    fontFamily: SERIF,
                                    fontSize: 13,
                                    fontWeight: 800,
                                    color: CARD,
                                    transform: "rotate(-12deg)",
                                  }}
                                >
                                  完
                                </span>
                              ) : isSel ? (
                                <span
                                  style={{
                                    width: 6,
                                    height: 6,
                                    borderRadius: "50%",
                                    background: st.level === 0 ? MUTED : CARD,
                                  }}
                                />
                              ) : null}
                            </button>
                          );
                        })}
                      </div>
                      {/* 選択セル詳細は、そのマスが属する分野の直下に出す */}
                      {selQis !== null &&
                        fd.topics.some((t) => t.topicId === sel) &&
                        renderTopicDetail(selQis)}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 本試験形式の2軸(#644) */}
            {attempts !== null && questionAttempts !== null && (
              <ExamStatsCard stats={examStats(questionAttempts, attempts, QUESTIONS)} />
            )}

            {/* 成長グラフ(集印の歩み) — 全件履歴で駆動 */}
            <GrowthChart attempts={attempts ?? []} questions={QUESTIONS} />

            <p
              style={{
                fontSize: 11.5,
                color: MUTED,
                textAlign: "center",
                marginTop: 16,
              }}
            >
              ※ 成績はこの端末(ブラウザ)に保存されます
            </p>

            {/* 記録の控え(書き出し・復元) — 端末依存のデータ消失に備える */}
            <BackupPanel
              attempts={storedAttempts}
              favorites={favorites}
              favoritesError={favoritesError}
              onImported={reloadAttempts}
            />
          </>
        )}

        {/* 免責(非公式・個人利用の明示) */}
        <DisclaimerFooter />
      </div>
    </div>
  );
}

/** マトリクス凡例の見本(完璧=丸 / 学習中・未着手=角) */
function LegendDot({
  shape,
  color,
  border,
  label,
}: {
  shape: "circle" | "square";
  color: string;
  border?: string;
  label: string;
}) {
  return (
    <span style={{ display: "flex", alignItems: "center", gap: 3, fontFamily: SANS }}>
      <span
        aria-hidden="true"
        style={{
          width: 9,
          height: 9,
          borderRadius: shape === "circle" ? "50%" : 2,
          background: color,
          border: border ? `1px solid ${border}` : undefined,
          display: "inline-block",
        }}
      />
      {label}
    </span>
  );
}
