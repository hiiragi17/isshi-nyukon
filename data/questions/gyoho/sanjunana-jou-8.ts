import type { Question } from "@/types";

/** q833 37条書面(宅建業法37条1項)。Issue #1516 */
export const sanjunanaJou8: Question = {
  id: "q833",
  topicId: "q13",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q833 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "37条書面",
  law: "宅建業法37条1項",
  scenario:
    "宅地建物取引業者Aの37条の書面の交付に関して判定せよ。",
  lesson: [
    "売買・交換では、自ら当事者なら相手方に、代理なら相手方と依頼者に、媒介なら各当事者に交付する。自ら貸主となる貸借は宅建業に当たらない(37条)。",
  ],
  choices: [
    {
      segments: [
        "Aは、自ら当事者として宅地の売買契約を締結したときは、その相手方に、遅滞なく、37条の書面を交付しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "自ら当事者の場合は相手方に交付するから", correct: true },
        { text: "自ら当事者の場合は交付が不要だから", correct: false },
        { text: "交付は引渡しの時までに行えばよいから", correct: false },
      ],
      explanation:
        "自分が売主や買主のときは、相手方に交付します。根拠: 37条1項",
    },
    {
      segments: [
        "Aは、当事者を代理して建物の売買契約を締結したときは、その相手方及び代理を依頼した者に、37条の書面を交付しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "代理では相手方と依頼者の両方に交付するから", correct: true },
        { text: "代理では相手方にだけ交付すればよいから", correct: false },
        { text: "代理では依頼者にだけ交付すればよいから", correct: false },
      ],
      explanation:
        "代理のときは、相手方と、代理を頼んだ人の両方に交付します。根拠: 37条1項",
    },
    {
      segments: [
        "Aは、自ら貸主として建物の賃貸借契約を締結した場合、",
        "借主に対して、37条の書面を交付しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "自ら貸借することは宅建業に当たらないから", correct: true },
        { text: "貸主は口頭で説明すれば足りるから", correct: false },
        { text: "交付義務があるのは借主の側だから", correct: false },
      ],
      explanation:
        "自分の建物を自分で貸すのは宅建業ではないので、交付義務はありません。根拠: 2条2号・37条",
    },
    {
      segments: [
        "Aは、宅地の交換の媒介により契約が成立した場合で、交換差金があるときは、その額並びに支払の時期及び方法を37条の書面に記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "交換差金の額・時期・方法は記載事項だから", correct: true },
        { text: "交換では金銭の事項は書かなくてよいから", correct: false },
        { text: "交換差金は額だけ書けば足りるから", correct: false },
      ],
      explanation:
        "交換差金があれば、額と、支払の時期と方法を書きます。根拠: 37条1項3号",
    },
  ],
};
