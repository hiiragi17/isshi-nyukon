import type { Question } from "@/types";

/** q758 弁済の充当(民法488条〜490条)。Issue #1408 */
export const bensaiJuutou5: Question = {
  id: "q758",
  topicId: "q283",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「問題の続きも進めて」(2027-01-01。別のセッションに書かれ、このセッションに伝えられた指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q758 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "弁済の充当",
  law: "民法488条〜490条",
  scenario:
    "AがBに弁済をする場合の充当に関して判定せよ。",
  lesson: [
    "合意があれば合意の順(490条)。なければ指定(488条1項・2項)、指定もなければ法定の順(488条4項)。利息と費用があれば費用、利息、元本の順(489条1項)。",
  ],
  choices: [
    {
      segments: [
        "給付が費用、利息、元本のいずれかの全部を消すのに足りないときは、488条の充当の規定が準用される。",
      ],
      correct: true,
      reasons: [
        { text: "同じ順位の中の充当には488条を準用するから", correct: true },
        { text: "債権者が自由に決められるから", correct: false },
        { text: "按分して充当すると決まっているから", correct: false },
      ],
      explanation:
        "同じ順位の中では、指定や法定の順の規定で決めます。根拠: 489条2項・488条",
    },
    {
      segments: [
        "AとBの間に充当の順序の合意がある場合でも、",
        "費用、利息、元本の順と異なる順序では充当できない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "合意があればその順序に従うから", correct: true },
        { text: "利息より先に元本には充てられないから", correct: false },
        { text: "合意は裁判所の認可が必要だから", correct: false },
      ],
      explanation:
        "充当の合意があれば、その順序が優先します。根拠: 490条",
    },
    {
      segments: [
        "Aが充当の指定をせず、Bが指定できる場合、Bは、",
        "受領の後、いつでも充当の指定をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "指定は受領の時にする必要があるから", correct: true },
        { text: "指定は受領から1か月以内でよいから", correct: false },
        { text: "弁済者の指定がなければ指定できないから", correct: false },
      ],
      explanation:
        "受領者の指定は、受領の時にします。根拠: 488条2項",
    },
    {
      segments: [
        "AもBも指定をせず、全ての債務が弁済期にないときは、",
        "弁済の利益にかかわらず、先に成立した債務から充当する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "弁済の利益が多いものから充当するから", correct: true },
        { text: "債権者が選んだ順に充当するから", correct: false },
        { text: "全部の債務に均等に充当するから", correct: false },
      ],
      explanation:
        "全部が弁済期にあるか、全部が弁済期にないときは、債務者の利益が多いものからです。根拠: 488条4項2号",
    },
  ],
};
