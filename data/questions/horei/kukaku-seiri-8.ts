import type { Question } from "@/types";

/** q264 審議会の権限・委員と過小宅地(○3つ) */
export const kukakuSeiri8: Question = {
  id: "q264",
  topicId: "q50",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #871)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「True にして」で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q264",
  },
  lawVersion: {
    revisionId: "329AC0000000119_20250601_504AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2025-06-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日と基準日が一致しないので checked。",
  },
  category: "法令上の制限",
  topic: "土地区画整理",
  law: "土地区画整理法56条・58条・91条",
  scenario: "土地区画整理法の土地区画整理審議会に関する次の記述を判定せよ。",
  lesson: [
    "審議会は、換地計画、仮換地の指定、減価補償金の交付について権限を持つ。",
    "委員の任期は、5年を超えない範囲で施行規程で定める。",
    "学識経験者の委員は、定数の5分の1まで。",
    "過小宅地の基準となる地積は、審議会の同意を得て施行者が定める。",
  ],
  choices: [
    {
      segments: [
        "土地区画整理審議会は、",
        "換地計画、仮換地の指定及び減価補償金の交付に関する事項について、法律に定める権限を行う。",
      ],
      correct: true,
      reasons: [
        {
          text: "審議会の権限の対象として定められているから",
          correct: true,
        },
        {
          text: "審議会は、賦課金の徴収だけを扱うから",
          correct: false,
        },
        {
          text: "審議会は、工事の請負契約を結ぶ機関だから",
          correct: false,
        },
      ],
      explanation:
        "その通り。権利者の意見を反映させる機関です(56条3項)。",
    },
    {
      segments: [
        "土地区画整理審議会の委員の任期は、",
        "5年を超えない範囲内で、施行規程で定める。",
      ],
      correct: true,
      reasons: [
        {
          text: "任期は、5年以内で施行規程が定めるから",
          correct: true,
        },
        {
          text: "任期は、法律で一律に2年と定められているから",
          correct: false,
        },
        {
          text: "委員には、任期の定めがないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。補欠は前任者の残りの期間です(58条6項)。",
    },
    {
      segments: [
        "知事や市町村長は、事業の施行のため必要があると認める場合、",
        "委員の定数の2分の1まで、学識経験者を委員に選任することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "学識経験者の委員は、定数の5分の1を超えられないから",
          correct: true,
        },
        {
          text: "委員は、すべて選挙で選ばなければならないから",
          correct: false,
        },
        {
          text: "学識経験者の人数に、上限はないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。定数の5分の1までです(58条3項)。",
    },
    {
      segments: [
        "過小宅地とならないように換地を定める場合の基準となる地積は、",
        "政令で定める基準に従い、施行者が審議会の同意を得て定める。",
      ],
      correct: true,
      reasons: [
        {
          text: "審議会の同意を得て、施行者が定めるものだから",
          correct: true,
        },
        {
          text: "基準の地積は、法律で一律に定められているから",
          correct: false,
        },
        {
          text: "基準の地積は、宅地の所有者が各自で決めるから",
          correct: false,
        },
      ],
      explanation:
        "その通り。狭すぎる宅地を避けるための基準です(91条2項)。",
    },
  ],
};
