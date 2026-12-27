import type { Question } from "@/types";

/** q248 35条の取引条件に関する事項(○3つ) */
export const juuyouJikou7: Question = {
  id: "q248",
  topicId: "q12",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #852)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「5問を true にする」で verified: true にした。人は原文を確認していない。記録は docs/verification/gyoho-verification.md の q248",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "宅建業法",
  topic: "重要事項説明(35条)",
  law: "宅建業法35条1項10号〜13号",
  scenario:
    "宅地建物取引業者Aが、自ら売主として建物を売買する場合の重要事項の説明に関する次の記述を判定せよ(相手方は宅地建物取引業者でないものとする)。",
  lesson: [
    "手付金等の保全措置は、措置の概要を説明する。",
    "支払金・預り金の保全と、契約不適合の担保責任の措置は、「講ずるかどうか」と、講ずるならその概要を説明する。",
    "代金の貸借のあっせんは、内容と、成立しないときの措置を説明する。",
  ],
  choices: [
    {
      segments: [
        "Aが手付金等を受領しようとする場合に保全措置が必要なときは、",
        "Aは、その措置の概要を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "手付金等の保全措置の概要は、35条の説明事項だから",
          correct: true,
        },
        {
          text: "保全措置の概要は、契約の締結後に知らせれば足りるから",
          correct: false,
        },
        {
          text: "保全措置は、37条書面にだけ記載するから",
          correct: false,
        },
      ],
      explanation:
        "その通り。35条1項10号の事項です。",
    },
    {
      segments: [
        "Aが代金に関する金銭の貸借のあっせんをする場合、",
        "あっせんの内容と、貸借が成立しないときの措置を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "あっせんの内容と不成立のときの措置は、説明事項だから",
          correct: true,
        },
        {
          text: "ローンは買主の問題なので、説明事項ではないから",
          correct: false,
        },
        {
          text: "不成立のときの措置は、成立しなかった後に説明するから",
          correct: false,
        },
      ],
      explanation:
        "その通り。ローンが通らないときの扱いも先に説明します(35条1項12号)。",
    },
    {
      segments: [
        "Aが国土交通省令・内閣府令で定める支払金又は預り金を受領しようとする場合、",
        "保全措置を講ずるかどうか、講ずる場合はその概要を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "保全措置の有無と概要は、説明事項だから",
          correct: true,
        },
        {
          text: "支払金や預り金は、いくら受け取っても説明がいらないから",
          correct: false,
        },
        {
          text: "保全措置を講ずる場合に限り、説明すればよいから",
          correct: false,
        },
      ],
      explanation:
        "その通り。講じない場合も、その旨を説明します(35条1項11号)。",
    },
    {
      segments: [
        "契約不適合を担保する責任の履行に関する措置については、",
        "措置を講ずる場合にその概要を説明すれば足り、講じないときは何も説明しなくてよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "措置を講ずるかどうか自体が、説明事項だから",
          correct: true,
        },
        {
          text: "担保責任の措置は、すべての業者が必ず講じなければならないから",
          correct: false,
        },
        {
          text: "担保責任の措置は、説明事項ではないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。講じないなら「講じない」と説明します(35条1項13号)。",
    },
  ],
};
