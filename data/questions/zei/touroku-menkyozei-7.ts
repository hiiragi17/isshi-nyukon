import type { Question } from "@/types";

/** q805 登録免許税(登録免許税法10条・18条・19条・21条)。Issue #1408 */
export const tourokuMenkyozei7: Question = {
  id: "q805",
  topicId: "q51",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q805 参照",
  },
  lawVersion: {
    revisionId: "342AC0000000035_20260401_507AC0000000052",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "登録免許税",
  law: "登録免許税法10条・18条・19条・21条",
  scenario:
    "不動産の登記に係る登録免許税に関して判定せよ。",
  lesson: [
    "不動産の登記の課税標準は、登記の時の価額。所有権以外の権利などがあっても、ないものとした価額による(10条1項)。持分の取得は持分の割合を掛ける(同条2項)。税額が1,000円未満なら1,000円(19条)。原則は現金で納付し、領収証書を申請書にはる(21条)。",
  ],
  choices: [
    {
      segments: [
        "抵当権が設定されている土地の所有権移転登記では、抵当権がないものとした場合の価額が課税標準となる。",
      ],
      correct: true,
      reasons: [
        { text: "権利や処分の制限はないものとして価額を定めるから", correct: true },
        { text: "抵当権の債権額を差し引くから", correct: false },
        { text: "抵当権があれば課税されないから", correct: false },
      ],
      explanation:
        "抵当権があっても、ないものとした価額で計算します。根拠: 10条1項",
    },
    {
      segments: [
        "不動産の持分の取得の登記では、不動産の価額に持分の割合を乗じた金額が課税標準となる。",
      ],
      correct: true,
      reasons: [
        { text: "持分の取得は割合を掛けた額だから", correct: true },
        { text: "持分でも全体の価額が課税標準だから", correct: false },
        { text: "持分の登記は定額課税だから", correct: false },
      ],
      explanation:
        "持分の登記は、価額に持分の割合を掛けます。根拠: 10条2項",
    },
    {
      segments: [
        "税率を適用して計算した登録免許税の額が1,000円に満たない場合、その税額は1,000円となる。",
      ],
      correct: true,
      reasons: [
        { text: "1,000円未満は1,000円とされるから", correct: true },
        { text: "切り捨てて0円になるから", correct: false },
        { text: "500円になるから", correct: false },
      ],
      explanation:
        "計算した税額が1,000円未満なら、1,000円です。根拠: 19条",
    },
    {
      segments: [
        "同一の申請書により二以上の登記を受ける場合、登録免許税は、",
        "最も高い税額の登記の分だけを納めれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "各登記の税額の合計額を納めるから", correct: true },
        { text: "最初の登記の分だけ納めるから", correct: false },
        { text: "合計額の2分の1を納めるから", correct: false },
      ],
      explanation:
        "一つの申請書でも、登記ごとに計算した額を合計します。根拠: 18条1項",
    },
  ],
};
