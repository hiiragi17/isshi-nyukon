import type { Question } from "@/types";

/** q318 供託所等に関する説明の内容と方法(○1つ) */
export const kyoutakushoSetsumei2: Question = {
  id: "q318",
  topicId: "q37",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #936)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにしていい」で verified: true にした。人は原文を確認していない。記録は docs/verification/gyoho-verification.md の q318",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "宅建業法",
  topic: "供託所等に関する説明",
  law: "宅建業法35条の2",
  scenario: "宅地建物取引業者Aが、宅建業者でないBに対して行う供託所等に関する説明について、次の記述を判定せよ。",
  lesson: [
    "説明は、契約が成立するまでの間にするようにする。相手が宅建業者のときは対象外。",
    "保証協会の社員でなければ、営業保証金を供託した主たる事務所の最寄りの供託所と所在地。",
    "社員なら、社員である旨、協会の名称・住所・事務所の所在地、弁済業務保証金の供託所と所在地。弁済業務開始日前は、営業保証金の供託所と所在地も説明する。",
    "貸借の契約も対象。",
  ],
  choices: [
    {
      segments: [
        "Aが保証協会の社員でないときは、",
        "営業保証金を供託した主たる事務所の最寄りの供託所及びその所在地を説明するようにしなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "社員でない業者は、営業保証金の供託所と所在地を説明するから",
          correct: true,
        },
        {
          text: "社員でない業者は、供託所の説明をしなくてよいから",
          correct: false,
        },
        {
          text: "説明するのは、営業保証金の額だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り(35条の2第1号)。",
    },
    {
      segments: [
        "Aが行う取引が建物の貸借の媒介である場合には、",
        "供託所等に関する説明をする必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "貸借の契約も、説明の対象に含まれるから",
          correct: true,
        },
        {
          text: "貸借の取引は、説明の対象外だから",
          correct: false,
        },
        {
          text: "貸借の媒介には、営業保証金が適用されないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。貸借も対象です(35条の2)。",
    },
    {
      segments: [
        "Aが保証協会の社員である場合には、",
        "社員である旨を説明する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "社員のときは、社員である旨や協会の名称などを説明するから",
          correct: true,
        },
        {
          text: "社員であることは、説明の対象ではないから",
          correct: false,
        },
        {
          text: "社員のときは、何も説明しなくてよいから",
          correct: false,
        },
      ],
      explanation:
        "誤り。社員である旨も説明します(35条の2第2号)。",
    },
    {
      segments: [
        "宅地建物取引業法は、供託所等に関する説明を、",
        "必ず書面を交付して行わなければならないと定めている。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "この条文は、書面の交付を義務づけていないから",
          correct: true,
        },
        {
          text: "供託所の説明は、書面の交付が条文で義務だから",
          correct: false,
        },
        {
          text: "供託所の説明は、契約書に記載すれば足りるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。35条の2に書面交付の定めはありません。",
    },
  ],
};
