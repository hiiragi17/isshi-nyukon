/**
 * lib/growth.ts のユニットテスト。
 * 全件履歴から「日ごとの集印(完璧論点)累積・得点率・審理数」を
 * 正しく導けることを検証する。
 */
import { describe, it, expect } from "vitest";
import type { Attempt, Question } from "@/types";
import { buildGrowth } from "@/lib/growth";

/**
 * ローカル日付から ISO を作る。buildGrowth はローカル暦日で日をまとめる仕様なので、
 * フィクスチャもローカル日付基準で作ってタイムゾーン非依存にする
 * (UTC 真夜中の固定文字列だと UTC より東西のランナーで暦日がずれてテストが割れる)。
 */
function iso(y: number, m: number, d: number, hour = 12): string {
  return new Date(y, m - 1, d, hour).toISOString();
}

/** テスト用 Attempt ヘルパー */
function attempt(
  questionId: string,
  choiceIndex: number,
  pts: number,
  max: number,
  answeredAt: string,
): Attempt {
  return { questionId, choiceIndex, pts, max, answeredAt, questionRevision: 1 };
}

/** 肢2つの zenshi 問題(○肢=2点 / ×肢=3点)を最小構成で作る */
function q2(id: string): Question {
  return {
    id,
    category: "宅建業法",
    topic: id,
    law: "テスト",
    lesson: [],
    choices: [
      { segments: ["a"], correct: true, reasons: [], explanation: "" },
      { segments: ["b"], correct: false, wrongIndex: 0, reasons: [], explanation: "" },
    ],
  };
}

/** calc 問題(1肢・満点2) */
function qCalc(id: string): Question {
  return {
    id,
    category: "法令上の制限",
    topic: id,
    law: "テスト",
    type: "calc",
    lesson: [],
    calc: {
      prompt: "",
      given: [],
      build: [],
      canonical: [],
      answer: 0,
      unit: "",
    },
  };
}

describe("buildGrowth — 空履歴", () => {
  it("履歴が空なら points も空で、集計は 0", () => {
    const g = buildGrowth([], [q2("q1")]);
    expect(g.points).toEqual([]);
    expect(g.totalAttempts).toBe(0);
    expect(g.activeDays).toBe(0);
    expect(g.currentSeal).toBe(0);
    expect(g.maxSeal).toBe(0);
    expect(g.avgScoreRate).toBe(0);
    expect(g.totalTopics).toBe(1);
  });
});

describe("buildGrowth — 日ごとの集計", () => {
  it("同じ暦日の Attempt は1点にまとまり、審理数と得点率を持つ", () => {
    const g = buildGrowth(
      [
        attempt("q1", 0, 2, 2, iso(2026, 7, 1, 9)),
        attempt("q1", 1, 0, 3, iso(2026, 7, 1, 10)),
      ],
      [q2("q1")],
    );
    expect(g.activeDays).toBe(1);
    expect(g.points[0].attempts).toBe(2);
    // 2/(2+3) = 0.4
    expect(g.points[0].scoreRate).toBeCloseTo(0.4);
    // 片方の肢を落としているので未完璧
    expect(g.points[0].sealCount).toBe(0);
  });

  it("別々の暦日は別の点になり、時系列順に並ぶ", () => {
    const g = buildGrowth(
      [
        attempt("q1", 1, 3, 3, iso(2026, 7, 2)),
        attempt("q1", 0, 2, 2, iso(2026, 7, 1)),
      ],
      [q2("q1")],
    );
    expect(g.points.map((p) => p.day)).toEqual(["2026-7-1", "2026-7-2"]);
  });
});

describe("buildGrowth — 集印(完璧論点)の再生", () => {
  it("全肢を最新で正解した日に集印が立つ", () => {
    const g = buildGrowth(
      [
        attempt("q1", 0, 2, 2, iso(2026, 7, 1)),
        attempt("q1", 1, 3, 3, iso(2026, 7, 2)),
      ],
      [q2("q1")],
    );
    // 1日目は片肢のみ → 未完璧、2日目に全肢完璧
    expect(g.points[0].sealCount).toBe(0);
    expect(g.points[1].sealCount).toBe(1);
    expect(g.currentSeal).toBe(1);
    expect(g.maxSeal).toBe(1);
  });

  it("一度完璧にした論点を後日落とすと集印は減る(履歴に忠実)", () => {
    const g = buildGrowth(
      [
        attempt("q1", 0, 2, 2, iso(2026, 7, 1, 9)),
        attempt("q1", 1, 3, 3, iso(2026, 7, 1, 10)),
        // 後日、○肢を失点で上書き
        attempt("q1", 0, 0, 2, iso(2026, 7, 3)),
      ],
      [q2("q1")],
    );
    expect(g.points[0].sealCount).toBe(1);
    expect(g.points[1].sealCount).toBe(0);
    expect(g.currentSeal).toBe(0);
    // 期間中の最大は 1
    expect(g.maxSeal).toBe(1);
  });

  it("calc は1肢で満点なら完璧になる", () => {
    const g = buildGrowth(
      [attempt("qc", 0, 2, 2, iso(2026, 7, 1))],
      [qCalc("qc")],
    );
    expect(g.currentSeal).toBe(1);
  });
});

describe("buildGrowth — 頻出論点の2周目(topicId グルーピング。Issue #165)", () => {
  /** q1 と同じ topicId を持つ2周目バリアント */
  function q2variant(id: string, topicId: string): Question {
    return { ...q2(id), id, topicId };
  }

  it("同じ topicId のバリアントは totalTopics で1論点として数える", () => {
    const g = buildGrowth(
      [],
      [q2variant("q1", "q1"), q2variant("q1-2", "q1"), q2("q2")],
    );
    expect(g.totalTopics).toBe(2);
  });

  it("片方のバリアントだけ完璧では集印が立たない(全バリアント完璧が必要)", () => {
    const g = buildGrowth(
      [
        attempt("q1", 0, 2, 2, iso(2026, 7, 1)),
        attempt("q1", 1, 3, 3, iso(2026, 7, 1)),
        // q1-2(2周目)は未着手のまま
      ],
      [q2variant("q1", "q1"), q2variant("q1-2", "q1")],
    );
    expect(g.currentSeal).toBe(0);
  });

  it("全バリアントが完璧なら1論点として集印が立つ", () => {
    const g = buildGrowth(
      [
        attempt("q1", 0, 2, 2, iso(2026, 7, 1)),
        attempt("q1", 1, 3, 3, iso(2026, 7, 1)),
        attempt("q1-2", 0, 2, 2, iso(2026, 7, 1)),
        attempt("q1-2", 1, 3, 3, iso(2026, 7, 1)),
      ],
      [q2variant("q1", "q1"), q2variant("q1-2", "q1")],
    );
    expect(g.currentSeal).toBe(1);
  });
});

describe("buildGrowth — 全期間の平均得点率", () => {
  it("全 Attempt の pts 合計 / max 合計", () => {
    const g = buildGrowth(
      [
        attempt("q1", 0, 2, 2, iso(2026, 7, 1)),
        attempt("q1", 1, 0, 3, iso(2026, 7, 2)),
      ],
      [q2("q1")],
    );
    // (2+0)/(2+3) = 0.4
    expect(g.avgScoreRate).toBeCloseTo(0.4);
    expect(g.totalAttempts).toBe(2);
  });
});

describe("buildGrowth — 後から追加した問題(addedAt。Issue #939)", () => {
  const first = q2("q1");
  const added: Question = { ...q2("q1-2"), topicId: "q1", addedAt: "2026-07-10" };
  const perfect = (id: string, at: string) => [
    attempt(id, 0, 2, 2, at),
    attempt(id, 1, 3, 3, at),
  ];

  it("追加日より前の日の集印は変わらず、追加日以後と現在は全問題で数える", () => {
    const g = buildGrowth(
      [
        ...perfect("q1", iso(2026, 7, 1)),
        attempt("q1", 0, 2, 2, iso(2026, 7, 10)),
      ],
      [first, added],
    );
    expect(g.points.map((p) => p.sealCount)).toEqual([1, 0]);
    expect(g.currentSeal).toBe(0);
    expect(g.maxSeal).toBe(1);
  });

  it("追加日より後に解いていなくても、現在の集印は全問題で数える", () => {
    const g = buildGrowth(perfect("q1", iso(2026, 7, 1)), [first, added]);
    expect(g.points[0].sealCount).toBe(1);
    expect(g.currentSeal).toBe(0);
  });

  it("その日にまだ1問も無い論点は数えない", () => {
    const later: Question = { ...q2("q2"), addedAt: "2026-07-10" };
    const g = buildGrowth(perfect("q1", iso(2026, 7, 1)), [first, later]);
    expect(g.points[0].sealCount).toBe(1);
  });

  it("追加日より前の日付でも、解いた記録がある問題は数える", () => {
    const g = buildGrowth(
      [...perfect("q1", iso(2026, 7, 1)), attempt("q1-2", 0, 0, 2, iso(2026, 7, 9))],
      [first, added],
    );
    expect(g.points.map((p) => p.sealCount)).toEqual([1, 0]);
  });
});
