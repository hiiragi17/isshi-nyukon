import type { Question } from "@/types";

/** q267 遅延した承諾・変更を加えた承諾・対話者への申込み(○3つ) */
export const keiyakuSeiritsu2: Question = {
  id: "q267",
  topicId: "q201",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #875)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「True にして」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q267",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "契約の成立(申込みと承諾)",
  law: "民法524条・525条・527条・528条",
  scenario: "契約の申込みと承諾に関する次の記述を判定せよ。",
  lesson: [
    "遅れて届いた承諾は、申込者が新たな申込みとみなせる。",
    "対話者への承諾の期間のない申込みは、対話が続く間はいつでも撤回できる。",
    "承諾の通知が要らない場合は、承諾と認められる事実があった時に成立する。",
    "変更を加えた承諾は、拒絶と新たな申込みになる。",
  ],
  choices: [
    {
      segments: [
        "申込者は、遅延した承諾を、",
        "新たな申込みとみなすことができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "遅れた承諾は、新たな申込みとして扱えるから",
          correct: true,
        },
        {
          text: "遅れた承諾でも、契約は必ず成立するから",
          correct: false,
        },
        {
          text: "遅れた承諾は、どう扱うこともできないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。申込者が改めて承諾すれば成立します(524条)。",
    },
    {
      segments: [
        "対話者に対して承諾の期間を定めないでした申込みは、",
        "対話が継続している間は、いつでも撤回することができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "対話の間は、いつでも撤回できると定められているから",
          correct: true,
        },
        {
          text: "申込みは、一切撤回できないから",
          correct: false,
        },
        {
          text: "撤回には、相手方の同意が必要だから",
          correct: false,
        },
      ],
      explanation:
        "その通り。対話者への申込みの特則です(525条2項)。",
    },
    {
      segments: [
        "申込者の意思表示や取引上の慣習により承諾の通知が要らない場合、",
        "契約は、承諾の意思表示と認めるべき事実があった時に成立する。",
      ],
      correct: true,
      reasons: [
        {
          text: "通知が不要なときは、承諾と認める事実で成立するから",
          correct: true,
        },
        {
          text: "承諾の通知がなければ、契約は成立しないから",
          correct: false,
        },
        {
          text: "申込みをした時に、さかのぼって成立するから",
          correct: false,
        },
      ],
      explanation:
        "その通り。注文を受けて発送する場合などです(527条)。",
    },
    {
      segments: [
        "承諾者が、申込みに条件を付けて承諾した場合、",
        "条件の部分を除いた内容で、契約が成立する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "申込みを拒絶して、新たな申込みをしたとみなされるから",
          correct: true,
        },
        {
          text: "条件も含めた内容で、当然に契約が成立するから",
          correct: false,
        },
        {
          text: "申込者は、条件を断ることができないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。拒絶と新たな申込みになります(528条)。",
    },
  ],
};
