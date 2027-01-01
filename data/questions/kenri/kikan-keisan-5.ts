import type { Question } from "@/types";

/** q760 期間の計算(民法140条〜143条)。Issue #1408 */
export const kikanKeisan5: Question = {
  id: "q760",
  topicId: "q208",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「問題の続きも進めて」(2027-01-01。別のセッションに書かれ、このセッションに伝えられた指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q760 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "期間の計算",
  law: "民法140条〜143条",
  scenario:
    "期間の計算に関して、法令や法律行為に別段の定めはないものとして判定せよ。",
  lesson: [
    "日・週・月・年で定めた期間は、午前零時から始まる場合を除き初日を入れない(140条)。月の初めから起算しないときは応当日の前日に満了し、応当日がなければ月末(143条2項)。",
  ],
  choices: [
    {
      segments: [
        "週の初めから起算しないで週によって期間を定めたときは、期間は、最後の週の起算日に応当する日の前日に満了する。",
      ],
      correct: true,
      reasons: [
        { text: "応当する日の前日に満了するから", correct: true },
        { text: "応当する日の当日に満了するから", correct: false },
        { text: "週末に満了すると決まっているから", correct: false },
      ],
      explanation:
        "起算日に応当する日の前日で満了します。根拠: 143条2項",
    },
    {
      segments: [
        "2027年3月30日の午前10時に「今から1か月」と定めた場合、",
        "期間は、5月1日の終了をもって満了する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "応当日がないので4月の末日に満了するから", correct: true },
        { text: "4月29日の終了で満了するから", correct: false },
        { text: "30日後の午前10時に満了するから", correct: false },
      ],
      explanation:
        "起算日は3月31日です。4月に31日はないので、4月30日で満了します。根拠: 140条・143条2項ただし書",
    },
    {
      segments: [
        "4月1日の午前零時から10日間と定めた場合、",
        "期間は、4月11日の終了をもって満了する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "初日を入れて数えるので10日で終わるから", correct: true },
        { text: "初日は常に数えないから", correct: false },
        { text: "午前零時の期間は翌日から数えるから", correct: false },
      ],
      explanation:
        "午前零時から始まるので初日を入れ、4月10日で満了します。根拠: 140条ただし書・141条",
    },
    {
      segments: [
        "期間の末日が日曜日や祝日に当たるときは、",
        "取引をしない慣習の有無にかかわらず、翌日に満了する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "慣習がある場合に限り翌日になるから", correct: true },
        { text: "休日でも必ずその日に満了するから", correct: false },
        { text: "前の日に満了すると決まっているから", correct: false },
      ],
      explanation:
        "翌日に延びるのは、その日に取引をしない慣習がある場合だけです。根拠: 142条",
    },
  ],
};
