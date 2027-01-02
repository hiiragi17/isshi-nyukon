import type { Question } from "@/types";

/** q850 重要事項説明(35条)(宅建業法35条1項)。Issue #1516 */
export const juuyouJikou14: Question = {
  id: "q850",
  topicId: "q12",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の２０問を作って」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q850 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "重要事項説明(35条)",
  law: "宅建業法35条1項",
  scenario:
    "宅地建物取引業者が建物の売買の媒介をする場合の重要事項の説明に関して判定せよ。",
  lesson: [
    "代金以外に授受される金銭の額と目的、ローンあっせんの内容と不成立の場合の措置、担保責任の履行措置を講ずるかなどを説明する。代金の額そのものは説明事項に挙げられていない(35条1項)。",
  ],
  choices: [
    {
      segments: [
        "代金以外に授受される金銭の額及び当該金銭の授受の目的を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "代金以外の金銭は額と目的が説明事項だから", correct: true },
        { text: "代金以外の金銭は引渡し後に説明するから", correct: false },
        { text: "手付金だけは説明しなくてよいから", correct: false },
      ],
      explanation:
        "代金以外にやり取りするお金は、額と目的を説明します。根拠: 35条1項7号",
    },
    {
      segments: [
        "代金に関する金銭の貸借のあっせんをするときは、そのあっせんの内容とともに、貸借が成立しないときの措置も説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "不成立のときの措置まで説明事項だから", correct: true },
        { text: "あっせんの内容だけ説明すれば足りるから", correct: false },
        { text: "措置は契約締結後に決めればよいから", correct: false },
      ],
      explanation:
        "ローンをあっせんするなら、内容と、借りられなかったときの扱いを説明します。根拠: 35条1項12号",
    },
    {
      segments: [
        "契約不適合を担保すべき責任の履行に関する保証保険契約の締結などの措置については、講ずるかどうかと、講ずる場合はその概要を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "講ずるかどうかも概要も説明事項だから", correct: true },
        { text: "措置を講ずる場合だけ説明すればよいから", correct: false },
        { text: "概要は引渡しの時に渡せばよいから", correct: false },
      ],
      explanation:
        "担保責任の保険などは、するかしないかと、する場合の概要を説明します。根拠: 35条1項13号",
    },
    {
      segments: [
        "代金の額並びにその支払の時期及び方法は、",
        "35条の重要事項として説明しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "代金の額や支払時期は37条書面の事項だから", correct: true },
        { text: "代金は媒介契約で決まるから", correct: false },
        { text: "代金は口頭でも説明してはならないから", correct: false },
      ],
      explanation:
        "代金の額や支払の時期・方法は、35条の事項ではなく、37条書面に書く事項です。根拠: 35条1項・37条1項3号",
    },
  ],
};
