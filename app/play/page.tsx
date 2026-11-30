"use client";

/**
 * セッション画面(範囲選択 → 出題 → 判決)。
 * プロトタイプ takken-zenshi-game.jsx の App(start / play / result の3スクリーン)を
 * 移植したもの。出題本体は 3 エンジン(zenshi / calc / spot)に委譲する。
 *
 * 成績は StorageAdapter(lib/storage)経由で全件履歴に保存し、
 * マウント時に「肢ごとの最新結果」を復元する(弱点判定・成績表示に使用)。
 */
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { QUESTIONS } from "@/data/questions";
import { storage, latestByItem, itemKey, parseItemKey } from "@/lib/storage";
import { loadAttempts, revisionOf } from "@/lib/attempts";
import { itemCountOf } from "@/lib/items";
import { maxOf } from "@/lib/scoring";
import {
  topicProgress,
  summarizeProgress,
  groupTopicProgress,
} from "@/lib/progress";
import {
  buildQuickSession,
  shuffleInPlace,
  type QuickState,
} from "@/lib/quickPick";
import { buildMockSession, dedupeByTopic, EXAM_DISTRIBUTION } from "@/lib/mock";
import {
  byCategoryPriority,
  byTopicPriority,
  topicPriorityLabel,
} from "@/lib/categories";
import {
  isMenjoQuestion,
  menjoQuestionIndices,
  MENJO_LABEL,
} from "@/lib/menjo";
import { INK, PAPER, CARD, AI_BLUE, AI_BLUE_BG, SHU, GREEN, MUTED, LINE, SERIF, SANS, RADIUS } from "@/lib/tokens";
import { page, col, card, outlineButton } from "@/lib/gameStyles";
import { Eyebrow } from "@/components/Eyebrow";
import { TermPopup } from "@/components/TermPopup";
import { ResultScreen, type ItemRecord } from "@/components/ResultScreen";
import { ZenshiEngine } from "@/components/engine/ZenshiEngine";
import { CalcEngine } from "@/components/engine/CalcEngine";
import { SpotEngine } from "@/components/engine/SpotEngine";
import { ATTEMPT_SAVE_ERROR } from "@/lib/storageErrors";

type Item = { qi: number; ci: number };
type Hist = { pts: number; max: number };

const allItems: Item[] = QUESTIONS.flatMap((q, i) =>
  Array.from({ length: itemCountOf(q) }, (_, j) => ({ qi: i, ci: j })),
);

/** ミニ模試で横断出題する論点数(本試験配分の縮小比。6〜8 論点の想定 / Issue #101) */
const MOCK_TOPIC_COUNT = 7;

/**
 * 論点(topicId)のユニーク数。頻出論点の2周目があると QUESTIONS.length は
 * 実際の論点数より大きくなるため、ミニ模試の可否判定はこちらを使う(Issue #165)。
 */
const UNIQUE_TOPIC_COUNT = new Set(
  QUESTIONS.map((q) => q.topicId ?? q.id),
).size;

/** questionId → QUESTIONS の添字。ダッシュボードから渡る itemKey の解決に使う */
const idToIndex = new Map(QUESTIONS.map((q, i) => [q.id, i] as const));

/** 分野(カテゴリ)一覧。優先度順(業法→法令→税→権利)で表示する */
const CATEGORIES = [...new Set(QUESTIONS.map((q) => q.category))].sort(
  byCategoryPriority,
);

/**
 * 分野 → その分野に属する論点の添字。全選択/全解除トグルで使うほか、範囲選択リストの
 * 表示順にもなる(レンダリング毎の再計算を避ける)。
 * 表示順は論点(topicId)の優先度順(lib/categories の byTopicPriority)。同じ topicId の
 * 2周目バリアントは安定ソートで元の登場順を保つ。QUESTIONS 配列の添字自体は変えない。
 */
const CATEGORY_INDICES = new Map<string, number[]>(
  CATEGORIES.map((cat) => [
    cat,
    QUESTIONS.reduce<number[]>((acc, q, i) => {
      if (q.category === cat) acc.push(i);
      return acc;
    }, []).sort((a, b) =>
      byTopicPriority(
        QUESTIONS[a].topicId ?? QUESTIONS[a].id,
        QUESTIONS[b].topicId ?? QUESTIONS[b].id,
      ),
    ),
  ]),
);

/** 分野 → その分野の肢数。「分野をしぼって少量で」の出題数ボタン(5/10/20)の出し分けに使う */
const CATEGORY_ITEM_COUNTS = new Map<string, number>(
  CATEGORIES.map((cat) => [
    cat,
    (CATEGORY_INDICES.get(cat) ?? []).reduce(
      (s, i) => s + itemCountOf(QUESTIONS[i]),
      0,
    ),
  ]),
);

/**
 * 5問免除科目(住宅金融支援機構・景品表示法・統計・土地・建物)に属する問題の添字と肢数。
 * 分野は「税・その他」のまま、印だけで絞り込む(lib/menjo)。
 */
const MENJO_INDICES = menjoQuestionIndices(QUESTIONS);
const MENJO_ITEM_COUNT = MENJO_INDICES.reduce(
  (s, i) => s + itemCountOf(QUESTIONS[i]),
  0,
);

/**
 * 論点(topicId)ごとの QUESTIONS 添字グループ。進捗サマリ(完璧 X/Y論点)は
 * QUESTIONS のエントリ単位ではなく、これで論点単位に数える(Issue #165)。
 * 頻出論点の2周目(同じ topicId)は検地帳マトリクスと同じく1論点として扱う。
 */
const TOPIC_ID_TO_QIS = new Map<string, number[]>();
QUESTIONS.forEach((q, i) => {
  const tid = q.topicId ?? q.id;
  const g = TOPIC_ID_TO_QIS.get(tid);
  if (g) g.push(i);
  else TOPIC_ID_TO_QIS.set(tid, [i]);
});

/** 分野 → その分野に属する論点(topicId)一覧。分野別の進捗サマリで使う */
const CATEGORY_TOPIC_IDS = new Map<string, string[]>(
  CATEGORIES.map((cat) => [
    cat,
    [...TOPIC_ID_TO_QIS.keys()].filter(
      (tid) => QUESTIONS[TOPIC_ID_TO_QIS.get(tid)![0]].category === cat,
    ),
  ]),
);

/**
 * ダッシュボードから ?items= で渡される itemKey 列(`${questionId}-${ci}`)を
 * セッションの Item[] に解決する。未知の id / 範囲外の ci は捨てる。
 */
const parseItemKeys = (raw: string): Item[] => {
  const items: Item[] = [];
  for (const key of raw.split(",")) {
    const parsed = parseItemKey(key);
    if (!parsed) continue;
    const qi = idToIndex.get(parsed.questionId);
    if (qi === undefined) continue;
    const ci = parsed.choiceIndex;
    if (ci < 0 || ci >= itemCountOf(QUESTIONS[qi])) continue;
    items.push({ qi, ci });
  }
  return items;
};

/**
 * 論点(問題 qi)の全肢が「最新で満点」か。未着手(記録ゼロ)は false。
 * get は肢ごとの最新結果を返す(履歴 state 由来 / 全件履歴由来のどちらでもよい)。
 */
const isAllPerfect = (
  qi: number,
  get: (qi: number, ci: number) => Hist | undefined,
): boolean => topicProgress(QUESTIONS[qi], (ci) => get(qi, ci)).level === 2;

export default function PlayPage() {
  const router = useRouter();
  const [screen, setScreen] = useState<"start" | "play" | "result">("start");
  const [selected, setSelected] = useState<Set<number>>(
    () => new Set(QUESTIONS.map((_, i) => i)),
  );
  const [sessionItems, setSessionItems] = useState<Item[]>([]);
  const [sessionSeq, setSessionSeq] = useState(0);
  const [idx, setIdx] = useState(0);
  const [records, setRecords] = useState<ItemRecord[]>([]);
  const [history, setHistory] = useState<{ [key: string]: Hist }>({});
  // 履歴の読み込みが終わったか。終わるまでは history が空のため全論点が「未挑戦」に見え、
  // 少量モードも全肢を「未着手」と分類してしまう。読み込み中の表示と開始ボタンの無効化に使う(#481)
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const [lessonOpen, setLessonOpen] = useState(false);
  // 範囲選択で論点一覧を開いている分野。既定は全分野たたんだ状態(分野の頭出しを優先)
  const [openCats, setOpenCats] = useState<Set<string>>(() => new Set());
  const [activeTerm, setActiveTerm] = useState<string | null>(null);
  // セッション開始時点で「完璧」だった論点。判決後に新規完璧到達を検出するのに使う
  const [perfectAtStart, setPerfectAtStart] = useState<Set<number>>(new Set());
  // このセッション中に保存できなかった解答の数。成功時と同じ見た目のまま進ませず、
  // 成績に残っていないことを伝える(出題中の案内・中断の確認文で使う・#473)
  const [saveFailures, setSaveFailures] = useState(0);

  // 保存済みの全件履歴から「肢ごとの最新結果」を復元する
  useEffect(() => {
    let alive = true;
    loadAttempts(storage, QUESTIONS)
      .then(({ current }) => {
        if (!alive) return;
        // 版番号が現在の問題と合う記録だけで復元する(lib/attempts・#592)
        const latest = latestByItem(current);
        const h: { [key: string]: Hist } = {};
        QUESTIONS.forEach((q, qi) => {
          const n = itemCountOf(q);
          for (let ci = 0; ci < n; ci++) {
            const a = latest.get(itemKey(q.id, ci));
            if (a) h[`${qi}-${ci}`] = { pts: a.pts, max: a.max };
          }
        });
        setHistory(h);
        setHistoryLoaded(true);
      })
      .catch((e) => {
        console.error("[storage] getAttempts に失敗しました", e);
        // 読めなくても開始は止めない(?items= 側と同じく、空の履歴に縮退して続ける)
        if (alive) setHistoryLoaded(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  // ダッシュボードから ?items= で来たら、その肢だけでセッションを自動開始する。
  // 判決後の新規完璧判定のため、開始時点の完璧論点を全件履歴から取り込む。
  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("items");
    if (!raw) return;
    const items = parseItemKeys(raw);
    if (!items.length) return;
    // 履歴の成否にかかわらずセッションは開始する。
    // 履歴が読めた場合のみ perfectAtStart を埋め、失敗時は空集合で始める
    // (ダッシュボードも同じストレージ失敗で空履歴に縮退するため挙動を揃える)。
    const begin = (perfect: Set<number>) => {
      setPerfectAtStart(perfect);
      setSessionItems(items);
      setSessionSeq((n) => n + 1);
      setIdx(0);
      setRecords([]);
      setSaveFailures(0);
      setLessonOpen(false);
      setActiveTerm(null);
      setScreen("play");
    };
    loadAttempts(storage, QUESTIONS)
      .then(({ current }) => {
        const latest = latestByItem(current);
        const getLatest = (qi: number, ci: number): Hist | undefined => {
          const a = latest.get(itemKey(QUESTIONS[qi].id, ci));
          return a ? { pts: a.pts, max: a.max } : undefined;
        };
        const perfect = new Set<number>();
        QUESTIONS.forEach((_, qi) => {
          if (isAllPerfect(qi, getLatest)) perfect.add(qi);
        });
        begin(perfect);
      })
      .catch((e) => {
        console.error("[storage] getAttempts に失敗しました", e);
        begin(new Set());
      });
    // マウント時に一度だけ。参照する QUESTIONS / 関数はモジュール定数
  }, []);

  const item = sessionItems[idx];
  const qi = item?.qi ?? 0;
  const ci = item?.ci ?? 0;
  const q = QUESTIONS[qi];
  const isCalc = q?.type === "calc";
  const isSpot = q?.type === "spot";
  const isZenshi = !isCalc && !isSpot;

  const score = records.reduce((s, r) => s + r.pts, 0);
  const sessionMax = sessionItems.reduce(
    (s, it) => s + maxOf(QUESTIONS[it.qi], it.ci),
    0,
  );

  const weakItems = allItems.filter((it) => {
    const h = history[`${it.qi}-${it.ci}`];
    return h && h.pts < h.max;
  });

  /** 論点1件の習熟統計(集計本体は lib/progress)。history=肢ごとの最新結果から導く */
  const topicStats = (i: number) =>
    topicProgress(QUESTIONS[i], (ci) => history[`${i}-${ci}`]);

  const openTerm = (w: string) => setActiveTerm((cur) => (cur === w ? null : w));

  // item を1件解き終えたときの記録(セッション成績 + 全件履歴への保存)
  const recordItem = (qi: number, ci: number, pts: number, max: number) => {
    setRecords((r) => [...r, { qi, ci, pts, max }]);
    setHistory((h) => ({ ...h, [`${qi}-${ci}`]: { pts, max } }));
    storage
      .saveAttempt({
        questionId: QUESTIONS[qi].id,
        choiceIndex: ci,
        pts,
        max,
        answeredAt: new Date().toISOString(),
        // 画面が実際に表示した問題データ(このページが読み込んだ QUESTIONS)の版。
        // 古いページがキャッシュから出た場合は、その古い版が記録される(#592)
        questionRevision: revisionOf(QUESTIONS[qi]),
      })
      .catch((e) => {
        console.error("[storage] saveAttempt に失敗しました", e);
        setSaveFailures((n) => n + 1);
      });
  };

  const startSession = (items: Item[]) => {
    // 開始時点で完璧だった論点を控える(判決後に新規完璧到達を見分けるため)
    const getHist = (qi: number, ci: number) => history[`${qi}-${ci}`];
    const perfect = new Set<number>();
    QUESTIONS.forEach((_, qi) => {
      if (isAllPerfect(qi, getHist)) perfect.add(qi);
    });
    setPerfectAtStart(perfect);
    setSessionItems(items);
    setSessionSeq((n) => n + 1);
    setIdx(0);
    setRecords([]);
    setSaveFailures(0);
    setLessonOpen(false);
    setActiveTerm(null);
    setScreen("play");
  };

  const startNormal = () => {
    const items = allItems.filter((it) => selected.has(it.qi));
    if (items.length) startSession(items);
  };

  const startWeak = () => {
    if (weakItems.length) startSession(weakItems);
  };

  /**
   * 少量モード: 選択中の範囲から n 肢だけ出題する。
   * 並び順(弱点 → 未着手 → その他)の組み立ては lib/quickPick に切り出し、
   * ここでは選択範囲の絞り込みと肢の分類だけを渡す。
   */
  const startQuick = (n: number) => {
    const pool = allItems.filter((it) => selected.has(it.qi));
    const classify = (it: Item): QuickState => {
      const h = history[`${it.qi}-${it.ci}`];
      if (!h) return "untried";
      return h.pts < h.max ? "weak" : "other";
    };
    const ordered = buildQuickSession(pool, classify, n, shuffleInPlace);
    if (ordered.length) startSession(ordered);
  };

  /**
   * 分野をしぼった少量モード: 出題範囲の選択(selected)には関わらず、
   * 指定した1分野だけから n 肢を弱点 → 未着手 → その他の順で抽出する。
   * 「分野を選ぶには論点を1つずつ選ぶしかない」を避けるための直行入口。
   */
  const startCategoryQuick = (cat: string, n: number) => {
    const catIndices = new Set(CATEGORY_INDICES.get(cat) ?? []);
    const pool = allItems.filter((it) => catIndices.has(it.qi));
    const classify = (it: Item): QuickState => {
      const h = history[`${it.qi}-${it.ci}`];
      if (!h) return "untried";
      return h.pts < h.max ? "weak" : "other";
    };
    const ordered = buildQuickSession(pool, classify, n, shuffleInPlace);
    if (ordered.length) startSession(ordered);
  };

  /**
   * 5問免除科目だけの少量モード: 出題範囲の選択(selected)には関わらず、
   * 5問免除科目(住宅金融支援機構・景品表示法・統計・土地・建物)の中から n 肢を
   * 弱点 → 未着手 → その他の順で抽出する。n に全肢数を渡せば、5科目を並び替えて全部出す。
   */
  const startMenjoQuick = (n: number) => {
    const menjo = new Set(MENJO_INDICES);
    const pool = allItems.filter((it) => menjo.has(it.qi));
    const classify = (it: Item): QuickState => {
      const h = history[`${it.qi}-${it.ci}`];
      if (!h) return "untried";
      return h.pts < h.max ? "weak" : "other";
    };
    const ordered = buildQuickSession(pool, classify, n, shuffleInPlace);
    if (ordered.length) startSession(ordered);
  };

  /**
   * ミニ模試: 選択範囲に関わらず全論点から、本試験配分(権利14:業法20:法令8:税8)に
   * 寄せて MOCK_TOPIC_COUNT 論点を横断抽出する。抽出は lib/mock に切り出し、
   * ここでは論点→肢の展開とセッション開始だけを行う。成績は通常どおり記録され、
   * 弱点判定・SRS・成長グラフに反映される(=召喚状とは別入口・非競合)。
   *
   * 頻出論点の2周目(同じ topicId)は、抽出前に1件へ間引く(Issue #165)。
   * 間引かないと同じ論点が同一模試に二重に出題されうるため。
   */
  const startMock = () => {
    const topics = dedupeByTopic(
      QUESTIONS.map((_, i) => i),
      (i) => QUESTIONS[i].topicId ?? QUESTIONS[i].id,
      shuffleInPlace,
    );
    const chosen = buildMockSession(
      topics,
      (i) => QUESTIONS[i].category,
      MOCK_TOPIC_COUNT,
      EXAM_DISTRIBUTION,
      shuffleInPlace,
    );
    const items = chosen.flatMap((qi) =>
      Array.from({ length: itemCountOf(QUESTIONS[qi]) }, (_, ci) => ({
        qi,
        ci,
      })),
    );
    if (items.length) startSession(items);
  };

  const startSessionMisses = () => {
    const misses = records
      .filter((r) => r.pts < r.max)
      .map((r) => ({ qi: r.qi, ci: r.ci }));
    if (misses.length) startSession(misses);
  };

  const next = () => {
    setActiveTerm(null);
    if (idx + 1 < sessionItems.length) {
      if (sessionItems[idx + 1].qi !== qi) setLessonOpen(false);
      setIdx(idx + 1);
    } else {
      setScreen("result");
    }
  };

  /**
   * 出題の途中で中断して検地帳へ戻る(#470)。解答済みの肢は recordItem で
   * 1肢ごとに保存済みなので、失われるのは判決(まとめ)の表示だけ。
   * それを確認文で伝えてから戻る。ただし保存に失敗した肢があれば、
   * 「保存済み」とは言わず、その肢数が成績に残らないことを伝える(#473)。新たに完璧到達した論点があれば、
   * 判決画面からの戻りと同じく ?stamped= で検地帳に朱印を押させる。
   */
  const quitSession = () => {
    const ok = window.confirm(
      records.length === 0
        ? "まだ解答した肢はありません。検地帳に戻りますか?"
        : saveFailures > 0
          ? `ここまでの${records.length}肢のうち${saveFailures}肢は、この端末に保存できなかったため成績に残りません。\n判決(まとめ)は表示されません。検地帳に戻りますか?`
          : `ここまでの${records.length}肢の解答は保存済みです。\n判決(まとめ)は表示されません。検地帳に戻りますか?`,
    );
    if (!ok) return;
    const getHist = (qi: number, ci: number) => history[`${qi}-${ci}`];
    const newlyPerfectIds = [...new Set(records.map((r) => r.qi))]
      .filter((i) => !perfectAtStart.has(i) && isAllPerfect(i, getHist))
      .map((i) => QUESTIONS[i].id);
    router.push(
      newlyPerfectIds.length ? `/?stamped=${newlyPerfectIds.join(",")}` : "/",
    );
  };

  const toTop = () => {
    setScreen("start");
    setLessonOpen(false);
    setActiveTerm(null);
  };

  const toggleTopic = (i: number) => {
    setSelected((s) => {
      const nextSet = new Set(s);
      if (nextSet.has(i)) nextSet.delete(i);
      else nextSet.add(i);
      return nextSet;
    });
  };

  // 全論点の一括選択 / 解除
  const selectAll = () => setSelected(new Set(QUESTIONS.map((_, i) => i)));
  const clearAll = () => setSelected(new Set());
  // 5問免除科目だけを選ぶ(分野は問わず、5科目の論点だけにチェックを付け直す)
  const selectMenjoOnly = () => setSelected(new Set(MENJO_INDICES));

  // 分野の論点一覧の開閉(選択状態には影響しない)
  const toggleCatOpen = (cat: string) => {
    setOpenCats((s) => {
      const nextSet = new Set(s);
      if (nextSet.has(cat)) nextSet.delete(cat);
      else nextSet.add(cat);
      return nextSet;
    });
  };

  // 分野ごとの一括トグル: その分野が全選択済みなら全解除、そうでなければ全選択
  const toggleCategory = (cat: string) => {
    setSelected((s) => {
      const idx = CATEGORY_INDICES.get(cat) ?? [];
      const allOn = idx.every((i) => s.has(i));
      const nextSet = new Set(s);
      idx.forEach((i) => (allOn ? nextSet.delete(i) : nextSet.add(i)));
      return nextSet;
    });
  };

  /* ================= START ================= */
  if (screen === "start") {
    const totalItems = [...selected].reduce(
      (s, i) => s + itemCountOf(QUESTIONS[i]),
      0,
    );
    const allSelected = selected.size === QUESTIONS.length;
    // 履歴の読み込み中は成績を出さず、開始ボタンも押せなくする(#481)
    const loading = !historyLoaded;
    const loadingText = "成績を読み込んでいます…";
    const startDisabledStyle = loading
      ? { opacity: 0.5, cursor: "not-allowed" }
      : {};
    // 選択数は進捗サマリ(完璧 X/Y論点)と同じく topicId 単位で数える(頻出論点の2周目は1論点)
    const countSelectedTopics = (indices: number[]): number =>
      new Set(
        indices
          .filter((i) => selected.has(i))
          .map((i) => QUESTIONS[i].topicId ?? QUESTIONS[i].id),
      ).size;
    const selectedTopics = countSelectedTopics([...selected]);
    const menjoOnly =
      selected.size === MENJO_INDICES.length &&
      MENJO_INDICES.every((i) => selected.has(i));
    // 進捗サマリ: 全論点の統計を1回だけ計算し、全体・分野の集計に使い回す
    const allStats = QUESTIONS.map((_, i) => topicStats(i));
    // 全体・分野の集計は topicId 単位(頻出論点の2周目は1論点として数える)
    const groupStat = (tid: string): ReturnType<typeof groupTopicProgress> =>
      groupTopicProgress(TOPIC_ID_TO_QIS.get(tid)!.map((i) => allStats[i]));
    const overall = summarizeProgress(
      [...TOPIC_ID_TO_QIS.keys()].map(groupStat),
    );
    return (
      <div style={page}>
        <div style={col}>
          <button
            onClick={() => router.push("/")}
            style={{
              padding: "6px 0",
              marginTop: 8,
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
            ← 検地帳
          </button>
          <div style={{ textAlign: "center", margin: "24px 0 32px" }}>
            <Eyebrow>宅建・全肢一問一答</Eyebrow>
            <h1
              style={{
                fontFamily: SERIF,
                fontSize: 44,
                fontWeight: 800,
                margin: "12px 0 8px",
                letterSpacing: 6,
              }}
            >
              一肢入魂
            </h1>
            <p style={{ color: MUTED, fontSize: 13, margin: 0, lineHeight: 2, letterSpacing: 0.3 }}>
              4択を当てるゲームではない。
              <br />
              全部の肢に、理由をつけて決着をつけるゲーム。
            </p>
          </div>

          {/* 本試験形式(4肢を比べて選ぶ→全肢決着)で1問解く入口(#643)。通常の出題とは別画面 */}
          <button
            onClick={() => router.push("/exam")}
            style={{
              ...outlineButton,
              width: "100%",
              minHeight: 48,
              marginBottom: 16,
              fontSize: 14,
              letterSpacing: 3,
            }}
          >
            本試験形式で解く(1問)
          </button>

          {totalItems >= 5 && (
            <div style={{ ...card, marginBottom: 16 }}>
              <Eyebrow>少量で始める</Eyebrow>
              <div
                style={{
                  fontFamily: SERIF,
                  fontWeight: 700,
                  fontSize: 15,
                  margin: "4px 0 4px",
                }}
              >
                通勤のスキマに、数肢だけ
              </div>
              <p
                style={{
                  fontSize: 12.5,
                  color: MUTED,
                  margin: "0 0 12px",
                  lineHeight: 1.8,
                }}
              >
                下の「審理する論点を選ぶ」で選んだ範囲(最初は全論点)から、弱点・未着手を優先して出題します。
              </p>
              <div style={{ display: "flex", gap: 8 }}>
                {[5, 10, 20]
                  .filter((s) => s <= totalItems)
                  .map((s) => (
                    <button
                      key={s}
                      onClick={() => startQuick(s)}
                      disabled={loading}
                      style={{
                        ...outlineButton,
                        ...startDisabledStyle,
                        flex: 1,
                        minHeight: 44,
                        padding: "12px 0",
                        fontSize: 15,
                        letterSpacing: 2,
                      }}
                    >
                      {s}肢
                    </button>
                  ))}
              </div>
            </div>
          )}

          {weakItems.length > 0 && (
            <button
              onClick={startWeak}
              style={{
                width: "100%",
                padding: "14px 0",
                fontSize: 15,
                fontWeight: 700,
                marginBottom: 16,
                fontFamily: SERIF,
                letterSpacing: 3,
                color: SHU,
                background: CARD,
                border: `2px solid ${SHU}`,
                borderRadius: RADIUS,
                cursor: "pointer",
              }}
            >
              弱点だけ復習する({weakItems.length}肢)
            </button>
          )}

          <div style={{ ...card, marginBottom: 16 }}>
            <Eyebrow>出題範囲</Eyebrow>
            <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 15, margin: "4px 0 4px" }}>
              審理する論点を選ぶ
            </div>
            <p style={{ fontSize: 12.5, color: MUTED, margin: "0 0 10px", lineHeight: 1.8 }}>
              分野名をタップすると論点の一覧を開閉できます。論点はタップで選択 /
              解除。挑戦済みの分野には成績が表示されます。
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                gap: 8,
                padding: "10px 12px",
                marginBottom: 12,
                background: AI_BLUE_BG,
                borderRadius: RADIUS,
              }}
            >
              <span
                style={{
                  fontFamily: SANS,
                  fontSize: 11,
                  letterSpacing: 2,
                  color: MUTED,
                  whiteSpace: "nowrap",
                }}
              >
                全体の進捗
              </span>
              <span
                style={{
                  fontFamily: SERIF,
                  fontSize: 13,
                  fontWeight: 700,
                  color:
                    !loading && overall.perfectTopics === overall.topics
                      ? GREEN
                      : INK,
                }}
              >
                {loading ? (
                  loadingText
                ) : (
                  <>
                    完璧 {overall.perfectTopics}/{overall.topics}論点・獲得{" "}
                    {overall.pts}/{overall.max}点
                  </>
                )}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
                marginBottom: 12,
              }}
            >
              <span style={{ fontFamily: SANS, fontSize: 12, color: MUTED }}>
                {selectedTopics}/{UNIQUE_TOPIC_COUNT} 論点を選択中(全{totalItems}肢)
              </span>
              <button
                type="button"
                onClick={allSelected ? clearAll : selectAll}
                aria-pressed={allSelected}
                style={{
                  ...outlineButton,
                  minHeight: 44,
                  padding: "10px 16px",
                  fontSize: 13,
                  letterSpacing: 1.5,
                }}
              >
                {allSelected ? "全解除" : "全選択"}
              </button>
            </div>
            {MENJO_INDICES.length > 0 && (
              <button
                type="button"
                onClick={selectMenjoOnly}
                aria-pressed={menjoOnly}
                style={{
                  ...outlineButton,
                  width: "100%",
                  minHeight: 44,
                  padding: "10px 16px",
                  marginBottom: 12,
                  fontSize: 13,
                  letterSpacing: 1.5,
                  background: menjoOnly ? AI_BLUE_BG : CARD,
                }}
              >
                {MENJO_LABEL}科目だけを選ぶ
              </button>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {CATEGORIES.map((cat, catIdx) => {
                const catIndices = CATEGORY_INDICES.get(cat) ?? [];
                const catAllOn = catIndices.every((i) => selected.has(i));
                const catSelected = countSelectedTopics(catIndices);
                const catSummary = summarizeProgress(
                  (CATEGORY_TOPIC_IDS.get(cat) ?? []).map(groupStat),
                );
                const catOpen = openCats.has(cat);
                const listId = `topic-list-${catIdx}`;
                return (
                <div key={cat} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 8,
                      marginTop: 6,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => toggleCatOpen(cat)}
                      aria-expanded={catOpen}
                      aria-controls={listId}
                      style={{
                        flex: 1,
                        minWidth: 0,
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        textAlign: "left",
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        padding: "10px 0",
                        minHeight: 44,
                        color: INK,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          flexShrink: 0,
                          width: 16,
                          textAlign: "center",
                          fontFamily: SANS,
                          fontSize: 14,
                          fontWeight: 700,
                          color: AI_BLUE,
                        }}
                      >
                        {catOpen ? "−" : "+"}
                      </span>
                      <span
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 2,
                          minWidth: 0,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: SANS,
                            fontSize: 11,
                            letterSpacing: 2,
                            color: MUTED,
                          }}
                        >
                          {cat}
                        </span>
                        {/* 数字の途中で折り返らないよう、成績と選択数は語単位で並べる */}
                        <span
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            columnGap: 6,
                            rowGap: 2,
                            fontFamily: SANS,
                            fontSize: 11,
                          }}
                        >
                          <span
                            style={{
                              whiteSpace: "nowrap",
                              color:
                                !loading &&
                                catSummary.perfectTopics === catSummary.topics
                                  ? GREEN
                                  : MUTED,
                            }}
                          >
                            {loading
                              ? loadingText
                              : `完璧 ${catSummary.perfectTopics}/${catSummary.topics}論点・${catSummary.pts}/${catSummary.max}点`}
                          </span>
                          {/* たたんでいる間はチェックが見えないので、選択数を出しておく */}
                          {!catOpen && (
                            <span style={{ whiteSpace: "nowrap", color: MUTED }}>
                              選択 {catSelected}論点
                            </span>
                          )}
                        </span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleCategory(cat)}
                      aria-pressed={catAllOn}
                      style={{
                        flexShrink: 0,
                        fontFamily: SANS,
                        fontSize: 11,
                        letterSpacing: 1,
                        fontWeight: 700,
                        color: AI_BLUE,
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        padding: "10px 4px",
                        minHeight: 44,
                      }}
                    >
                      {catAllOn ? "この分野を全解除" : "この分野を全選択"}
                    </button>
                  </div>
                  <div
                    id={listId}
                    style={{ display: "flex", flexDirection: "column", gap: 8 }}
                  >
                  {catOpen && catIndices.map((i) => {
                    const qq = QUESTIONS[i];
                    const on = selected.has(i);
                    const st = allStats[i];
                    const tierLabel = topicPriorityLabel(qq.topicId ?? qq.id);
                    return (
                      <button
                        key={qq.id}
                        onClick={() => toggleTopic(i)}
                        aria-pressed={on}
                        style={{
                          textAlign: "left",
                          padding: 14,
                          borderRadius: RADIUS,
                          cursor: "pointer",
                          background: on ? AI_BLUE_BG : CARD,
                          border: `2px solid ${on ? AI_BLUE : LINE}`,
                          fontFamily: SANS,
                          color: INK,
                          opacity: on ? 1 : 0.75,
                          transition: "border-color .15s, background .15s, opacity .15s",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span
                            aria-hidden="true"
                            style={{
                              flexShrink: 0,
                              width: 22,
                              height: 22,
                              borderRadius: "50%",
                              border: `2px solid ${on ? AI_BLUE : "#B9BEB6"}`,
                              background: on ? AI_BLUE : "transparent",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              transition: "background .15s, border-color .15s",
                            }}
                          >
                            {on && (
                              <svg viewBox="0 0 12 12" width="12" height="12">
                                <path
                                  d="M2 6.5 L5 9.2 L10 2.8"
                                  fill="none"
                                  stroke={CARD}
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </span>
                          <span style={{ flex: 1, minWidth: 0 }}>
                            <span style={{ fontSize: 15, fontWeight: 700, display: "block" }}>
                              {qq.topic}
                            </span>
                            <span style={{ color: MUTED, fontWeight: 400, fontSize: 12 }}>
                              {qq.law}
                              {TOPIC_ID_TO_QIS.get(qq.topicId ?? qq.id)![0] !== i &&
                                " ・ 2周目"}
                              {tierLabel && ` ・ ${tierLabel}`}
                              {isMenjoQuestion(qq) && ` ・ ${MENJO_LABEL}`}
                            </span>
                          </span>
                          {loading ? null : st.tried > 0 ? (
                            <span
                              style={{
                                fontFamily: SERIF,
                                fontSize: 13,
                                fontWeight: 700,
                                color:
                                  st.perfect === st.n
                                    ? GREEN
                                    : st.pts >= st.max * 0.6
                                      ? INK
                                      : SHU,
                                whiteSpace: "nowrap",
                              }}
                            >
                              {st.pts}/{st.max}点・完璧 {st.perfect}/{st.n}肢
                            </span>
                          ) : (
                            <span style={{ fontSize: 12, color: MUTED, whiteSpace: "nowrap" }}>
                              未挑戦
                            </span>
                          )}
                        </div>
                        {!loading && st.tried > 0 && (
                          <div
                            style={{ height: 4, background: LINE, borderRadius: 2, marginTop: 10 }}
                          >
                            <div
                              style={{
                                height: 4,
                                width: `${Math.round((st.pts / st.max) * 100)}%`,
                                background: st.perfect === st.n ? GREEN : SHU,
                                borderRadius: 2,
                              }}
                            />
                          </div>
                        )}
                      </button>
                    );
                  })}
                  </div>
                </div>
                );
              })}
            </div>
          </div>

          {/*
            範囲を決めたらすぐ審理に入れるよう、開廷ボタンは選択カードの直下に置く。
            論点一覧を開くとカードが縦に伸びる(64論点)ため、sticky で画面下端に貼り付け、
            一覧のどこを見ていてもワンタップで開廷できるようにする。
          */}
          <div
            style={{
              position: "sticky",
              bottom: 0,
              zIndex: 5,
              padding: "12px 0 max(12px, env(safe-area-inset-bottom))",
              marginBottom: 16,
              background: PAPER,
              borderTop: `1px solid ${LINE}`,
            }}
          >
            <button
              onClick={startNormal}
              disabled={selected.size === 0 || loading}
              style={{
                width: "100%",
                padding: "16px 0",
                fontSize: 17,
                fontWeight: 700,
                fontFamily: SERIF,
                letterSpacing: 5,
                color: CARD,
                background: selected.size === 0 || loading ? MUTED : INK,
                border: "none",
                borderRadius: RADIUS,
                cursor: selected.size === 0 || loading ? "not-allowed" : "pointer",
              }}
            >
              開廷する{selected.size > 0 && `(全${totalItems}肢)`}
            </button>
          </div>

          {/* 使う頻度が低い始め方は、最初の画面を軽くするためたたんでおく */}
          <details style={{ marginBottom: 16 }}>
            <summary
              style={{
                padding: "14px 0",
                fontFamily: SERIF,
                fontWeight: 700,
                fontSize: 14,
                letterSpacing: 2,
                color: AI_BLUE,
                cursor: "pointer",
              }}
            >
              ほかの始め方(5問免除・分野別・予行演習)
            </summary>
            <div style={{ marginTop: 8 }}>
          {MENJO_ITEM_COUNT >= 5 && (
            <div style={{ ...card, marginBottom: 16 }}>
              <Eyebrow>{MENJO_LABEL}科目</Eyebrow>
              <div
                style={{
                  fontFamily: SERIF,
                  fontWeight: 700,
                  fontSize: 15,
                  margin: "4px 0 4px",
                }}
              >
                免除対象の5科目だけ解く
              </div>
              <p
                style={{
                  fontSize: 12.5,
                  color: MUTED,
                  margin: "0 0 12px",
                  lineHeight: 1.8,
                }}
              >
                住宅金融支援機構・景品表示法・統計・土地・建物の中から、上の「審理する論点を選ぶ」の選択状態とは関係なく、弱点・未着手を優先して出題します。
              </p>
              <div style={{ display: "flex", gap: 8 }}>
                {[5, 10, 20]
                  .filter((s) => s < MENJO_ITEM_COUNT)
                  .map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => startMenjoQuick(s)}
                      disabled={loading}
                      aria-label={`${MENJO_LABEL}科目から${s}肢`}
                      style={{
                        ...outlineButton,
                        ...startDisabledStyle,
                        flex: 1,
                        minHeight: 44,
                        padding: "12px 0",
                        fontSize: 15,
                        letterSpacing: 2,
                      }}
                    >
                      {s}肢
                    </button>
                  ))}
                <button
                  type="button"
                  onClick={() => startMenjoQuick(MENJO_ITEM_COUNT)}
                  disabled={loading}
                  aria-label={`${MENJO_LABEL}科目を全${MENJO_ITEM_COUNT}肢`}
                  style={{
                    ...outlineButton,
                    ...startDisabledStyle,
                    flex: 2,
                    minHeight: 44,
                    padding: "12px 0",
                    fontSize: 15,
                    letterSpacing: 2,
                  }}
                >
                  全{MENJO_ITEM_COUNT}肢
                </button>
              </div>
            </div>
          )}

          {CATEGORIES.some((cat) => (CATEGORY_ITEM_COUNTS.get(cat) ?? 0) >= 5) && (
            <div style={{ ...card, marginBottom: 16 }}>
              <Eyebrow>分野をしぼって少量で</Eyebrow>
              <div
                style={{
                  fontFamily: SERIF,
                  fontWeight: 700,
                  fontSize: 15,
                  margin: "4px 0 4px",
                }}
              >
                この分野だけ、数肢だけ
              </div>
              <p
                style={{
                  fontSize: 12.5,
                  color: MUTED,
                  margin: "0 0 12px",
                  lineHeight: 1.8,
                }}
              >
                上の「審理する論点を選ぶ」の選択状態とは関係なく、選んだ分野の中から弱点・未着手を優先して出題します。
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {CATEGORIES.map((cat) => {
                  const catTotal = CATEGORY_ITEM_COUNTS.get(cat) ?? 0;
                  const sizes = [5, 10, 20].filter((s) => s <= catTotal);
                  if (!sizes.length) return null;
                  return (
                    <div
                      key={cat}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: SANS,
                          fontSize: 12,
                          color: INK,
                          flexShrink: 0,
                          minWidth: 84,
                        }}
                      >
                        {cat}
                      </span>
                      {sizes.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => startCategoryQuick(cat, s)}
                          disabled={loading}
                          aria-label={`${cat}から${s}肢`}
                          style={{
                            ...outlineButton,
                            ...startDisabledStyle,
                            flex: 1,
                            minHeight: 44,
                            padding: "8px 0",
                            fontSize: 13,
                            letterSpacing: 1,
                          }}
                        >
                          {s}肢
                        </button>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {UNIQUE_TOPIC_COUNT >= MOCK_TOPIC_COUNT && (
            <div style={{ ...card, marginBottom: 16 }}>
              <Eyebrow>本試験形式</Eyebrow>
              <div
                style={{
                  fontFamily: SERIF,
                  fontWeight: 700,
                  fontSize: 15,
                  margin: "4px 0 4px",
                }}
              >
                分野横断で予行演習
              </div>
              <p
                style={{
                  fontSize: 12.5,
                  color: MUTED,
                  margin: "0 0 12px",
                  lineHeight: 1.8,
                }}
              >
                本試験の分野配分(権利14 : 業法20 : 法令8 : 税8)に寄せて、全範囲から{" "}
                {MOCK_TOPIC_COUNT}論点を回替わりで横断出題します。成績は通常どおり記録されます。
              </p>
              <button
                onClick={startMock}
                disabled={loading}
                style={{
                  width: "100%",
                  minHeight: 44,
                  padding: "12px 0",
                  fontSize: 15,
                  fontWeight: 700,
                  fontFamily: SERIF,
                  letterSpacing: 3,
                  color: AI_BLUE,
                  background: CARD,
                  border: `2px solid ${AI_BLUE}`,
                  borderRadius: RADIUS,
                  cursor: loading ? "not-allowed" : "pointer",
                  opacity: loading ? 0.5 : 1,
                }}
              >
                予行に臨む(約{MOCK_TOPIC_COUNT}論点)
              </button>
            </div>
          )}
            </div>
          </details>

          <details style={{ marginBottom: 16 }}>
            <summary
              style={{
                padding: "14px 0",
                fontFamily: SERIF,
                fontWeight: 700,
                fontSize: 14,
                letterSpacing: 2,
                color: AI_BLUE,
                cursor: "pointer",
              }}
            >
              遊び方・用語の案内
            </summary>
            <div style={{ marginTop: 8 }}>
          {/* 遊び方・用語の案内は一度読めば足りる説明なので、開廷ボタンより下に置く */}
          <div style={{ ...card, marginBottom: 16 }}>
            <Eyebrow>遊び方</Eyebrow>
            <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 15, margin: "4px 0 12px" }}>
              三段で決着をつける
            </div>
            <ol style={{ margin: 0, paddingLeft: 20, lineHeight: 2, fontSize: 14 }}>
              <li>
                肢(選択肢の文)を1つずつ読み、<b>正しい / 誤り</b> を判定する{" "}
                <span style={{ color: SHU }}>… 1点</span>
              </li>
              <li>
                「誤り」なら、文中の<b>誤っている箇所</b>をタップし{" "}
                <span style={{ color: SHU }}>… 1点</span>、<b>なぜ誤りか</b>を選ぶ{" "}
                <span style={{ color: SHU }}>… 1点</span>
              </li>
              <li>
                「正しい」なら、<b>なぜ正しいと言えるのか根拠</b>を選ぶ{" "}
                <span style={{ color: SHU }}>… 1点</span>
              </li>
            </ol>
            <p
              style={{
                fontSize: 13,
                color: MUTED,
                margin: "14px 0 0",
                paddingTop: 12,
                borderTop: `1px solid ${LINE}`,
                lineHeight: 1.9,
              }}
            >
              勘で当たっても、根拠と理由が答えられなければ点は伸びません。本試験の「個数問題」対策と同じ頭の使い方です。
            </p>
          </div>

          <div style={{ ...card }}>
            <div style={{ fontSize: 13, lineHeight: 1.8 }}>
              <span style={{ color: MUTED }}>
                知識ゼロでも大丈夫。
                <span style={{ borderBottom: `2px dotted ${AI_BLUE}`, color: INK }}>
                  点線のついた法律用語
                </span>
                はタップすると意味が表示されます。ルールを先に予習したいときは、各問の「30秒レッスン」をどうぞ。
              </span>
            </div>
          </div>
            </div>
          </details>

          <p style={{ fontSize: 11.5, color: MUTED, textAlign: "center", marginTop: 14 }}>
            ※ 成績はこの端末(ブラウザ)に保存されます
          </p>
        </div>
      </div>
    );
  }

  /* ================= RESULT ================= */
  if (screen === "result") {
    // このセッションで新たに完璧到達した論点(検地帳で朱印を押させる)
    const getHist = (qi: number, ci: number) => history[`${qi}-${ci}`];
    const newlyPerfectIds = [...new Set(records.map((r) => r.qi))]
      .filter((i) => !perfectAtStart.has(i) && isAllPerfect(i, getHist))
      .map((i) => QUESTIONS[i].id);
    return (
      <ResultScreen
        records={records}
        score={score}
        sessionMax={sessionMax}
        newlyPerfectIds={newlyPerfectIds}
        saveFailures={saveFailures}
        onRetryMisses={startSessionMisses}
        onToTop={toTop}
      />
    );
  }

  /* ================= PLAY ================= */
  const nextLabel =
    idx + 1 < sessionItems.length
      ? sessionItems[idx + 1].qi === qi
        ? "次の肢へ"
        : "次の問題へ"
      : "判決を聞く";
  const engineKey = `${sessionSeq}-${idx}`;

  return (
    <div style={page}>
      <div style={col}>
        {/* 中断(解答済みの肢は保存済み。確認のうえ検地帳へ戻る) */}
        <button
          type="button"
          onClick={quitSession}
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
        {/* 進捗 */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            gap: 8,
            marginBottom: 10,
          }}
        >
          {/* 論点名が長いと右の通算スコアに食い込むため、左は minWidth:0 で折り返し、
              右は flexShrink:0 + nowrap で 1 行に保って重なりを防ぐ */}
          <div style={{ fontFamily: SERIF, fontSize: 15, minWidth: 0 }}>
            <b>第{idx + 1}肢</b>
            <span style={{ color: MUTED }}> / 全{sessionItems.length}肢</span>
            <span style={{ margin: "0 8px", color: LINE }}>|</span>
            <span style={{ fontSize: 13 }}>
              {q.topic}・{isCalc ? "計算" : isSpot ? "広告" : `肢${ci + 1}`}
            </span>
          </div>
          {/* 出題中はセッション満点(分母)を出さない。肢の満点は ○肢=2点 / ×肢=3点 と
              決まっているため、満点を見せると解答済みの肢の得点との差から
              残っている肢の正誤(とくに最終肢)が答える前に逆算できてしまう。
              満点は判決画面(ResultScreen)で初めて示す。 */}
          <div style={{ fontFamily: SERIF, fontSize: 15, flexShrink: 0, whiteSpace: "nowrap" }}>
            <span style={{ color: MUTED, fontSize: 12 }}>通算 </span>
            <b>
              {score}
              <span style={{ fontSize: 12, color: MUTED }}>点</span>
            </b>
          </div>
        </div>
        <div style={{ height: 4, background: LINE, borderRadius: 2, marginBottom: 24 }}>
          <div
            style={{
              height: 4,
              width: `${sessionItems.length ? (idx / sessionItems.length) * 100 : 0}%`,
              background: SHU,
              borderRadius: 2,
              transition: "width .3s",
            }}
          />
        </div>

        {/* 解答の保存に失敗した(容量超過・プライベートモード等)。出題は続けられるが、
            成績に残っていないことを伝える(#473) */}
        {saveFailures > 0 && (
          <div
            role="alert"
            style={{
              ...card,
              // 解説を読むためにスクロールしていても見えるよう、画面上部に貼り付ける
              position: "sticky",
              top: 8,
              zIndex: 5,
              padding: "12px 16px",
              marginTop: -12,
              marginBottom: 16,
              borderLeft: `4px solid ${SHU}`,
              fontSize: 13,
              lineHeight: 1.8,
            }}
          >
            {ATTEMPT_SAVE_ERROR}
          </div>
        )}

        {isZenshi && (
          <ZenshiEngine
            key={engineKey}
            question={q}
            ci={ci}
            onTerm={openTerm}
            lessonOpen={lessonOpen}
            onToggleLesson={() => setLessonOpen((v) => !v)}
            onComplete={(r) => recordItem(qi, ci, r.pts, r.max)}
            nextLabel={nextLabel}
            onNext={next}
          />
        )}
        {isCalc && (
          <CalcEngine
            key={engineKey}
            question={q}
            onTerm={openTerm}
            lessonOpen={lessonOpen}
            onToggleLesson={() => setLessonOpen((v) => !v)}
            onComplete={(r) => recordItem(qi, ci, r.pts, r.max)}
            nextLabel={nextLabel}
            onNext={next}
          />
        )}
        {isSpot && (
          <SpotEngine
            key={engineKey}
            question={q}
            onTerm={openTerm}
            lessonOpen={lessonOpen}
            onToggleLesson={() => setLessonOpen((v) => !v)}
            onComplete={(r) => recordItem(qi, ci, r.pts, r.max)}
            nextLabel={nextLabel}
            onNext={next}
          />
        )}

        <TermPopup term={activeTerm} onClose={() => setActiveTerm(null)} />
      </div>
    </div>
  );
}
