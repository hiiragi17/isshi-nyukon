import type { Question } from "@/types";

/** q580 相隣関係(隣地の使用と境界の設備)(民法209条・224条・229条)。Issue #1196 */
export const sourinKankei5: Question = {
  id: "q580",
  topicId: "q125",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q580 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "相隣関係(隣地の使用と境界の設備)",
  law: "民法209条・224条・229条",
  scenario:
    "隣り合う甲土地(所有者A)と乙土地(所有者B)に関して、次の記述を判定せよ。",
  lesson: [
    "隣地の使用。境界付近の建物の修繕などに必要な範囲で隣地を使える。損害を受けた者は償金を請求できる(209条1項・4項)。",
    "境界の設備。境界標の設置と保存の費用は等しい割合で負担し、測量の費用は土地の広さに応じて分担する(224条)。境界線上の境界標や塀は共有と推定する(229条)。",
  ],
  choices: [
    {
      segments: [
        "Aが境界付近の建物を修繕するために乙土地を使用してBが損害を受けたときは、Bは、その償金を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "損害を受けた隣地の所有者は償金を請求できるから", correct: true },
        { text: "修繕のためなら償金はないから", correct: false },
        { text: "使用を断れるだけで償金は請求できないから", correct: false },
      ],
      explanation:
        "その通り(209条4項)。",
    },
    {
      segments: [
        "甲土地と乙土地の境界線上に設けた塀は、AとBの共有に属するものと推定される。",
      ],
      correct: true,
      reasons: [
        { text: "境界線上の工作物は共有と推定するから", correct: true },
        { text: "土地の広い方の所有だから", correct: false },
        { text: "先に作った方の所有だから", correct: false },
      ],
      explanation:
        "その通り(229条)。",
    },
    {
      segments: [
        "AとBが境界標を設置する場合、境界標の設置の費用と測量の費用は、",
        "いずれも等しい割合で負担する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "測量の費用は土地の広さに応じるから", correct: true },
        { text: "全部を土地の広さに応じるから", correct: false },
        { text: "全部をAが負担するから", correct: false },
      ],
      explanation:
        "誤り。測量の費用は土地の広狭に応じて分担します(224条ただし書)。",
    },
    {
      segments: [
        "Aは、隣地を使用するときは、隣地の所有者及び隣地使用者のために損害が最も少ない日時、場所及び方法を選ばなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "損害が最も少ない方法を選ぶ義務があるから", correct: true },
        { text: "Aの都合で自由に選べるから", correct: false },
        { text: "裁判所が決めた日に限るから", correct: false },
      ],
      explanation:
        "その通り(209条2項)。",
    },
  ],
};
