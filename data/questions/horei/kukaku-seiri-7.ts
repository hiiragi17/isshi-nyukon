import type { Question } from "@/types";

/** q263 換地不指定と清算金・審議会の有無(○1つ) */
export const kukakuSeiri7: Question = {
  id: "q263",
  topicId: "q50",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #870)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「True にして」で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q263",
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
  law: "土地区画整理法56条・90条・94条・110条",
  scenario: "土地区画整理法に関する次の記述を判定せよ。",
  lesson: [
    "換地で生じる不均衡は、金銭で清算する。",
    "宅地の所有者の申出や同意があれば、換地を定めないことができる。",
    "清算金は、利子を付して分割で徴収・交付することができる。",
    "土地区画整理審議会は、都道府県や市町村が施行する事業などに置かれる。組合施行には置かれない。",
  ],
  choices: [
    {
      segments: [
        "換地などを定める場合に不均衡が生ずると認められるときは、",
        "土地を追加して交付することにより清算する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "金銭で清算し、換地計画に額を定めるものだから",
          correct: true,
        },
        {
          text: "不均衡が生じても、清算はしないから",
          correct: false,
        },
        {
          text: "清算は、建物を交付して行うものだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。清算は金銭で行います(94条)。",
    },
    {
      segments: [
        "宅地の所有者の申出又は同意があった場合には、",
        "換地計画で、その宅地の全部又は一部について換地を定めないことができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "所有者の申出や同意があれば、換地を定めないことができるから",
          correct: true,
        },
        {
          text: "換地は、どんな場合も必ず定めなければならないから",
          correct: false,
        },
        {
          text: "換地を定めないには、審議会の議決だけで足りるから",
          correct: false,
        },
      ],
      explanation:
        "その通り。権利を持つ人がいるときは、その同意も必要です(90条)。",
    },
    {
      segments: [
        "換地処分で確定した清算金は、",
        "利子を付して分割で徴収し、又は交付することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "政令の定めにより、利子を付して分割できるから",
          correct: true,
        },
        {
          text: "清算金は、仮換地の指定の時に全額を払うものだから",
          correct: false,
        },
        {
          text: "分割できるのは、利子を付さない場合だけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。分割の徴収・交付ができます(110条2項)。",
    },
    {
      segments: [
        "土地区画整理組合が施行する事業では、",
        "事業ごとに土地区画整理審議会が置かれる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "審議会は、都道府県や市町村が施行する事業に置くものとされているから",
          correct: true,
        },
        {
          text: "審議会は、個人が施行する事業にだけ置くものだから",
          correct: false,
        },
        {
          text: "審議会は、換地処分の後に置くものだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。組合には総会があり、この審議会は置きません(56条)。",
    },
  ],
};
