import type { Question } from "@/types";

/** q754 抵当権の効力(民法369条・387条・389条・395条)。Issue #1408 */
export const teitoukenKouryoku5: Question = {
  id: "q754",
  topicId: "q276",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「問題の続きも進めて」(2027-01-01。別のセッションに書かれ、このセッションに伝えられた指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q754 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "抵当権の効力",
  law: "民法369条・387条・389条・395条",
  scenario:
    "抵当権に関して判定せよ。",
  lesson: [
    "地上権と永小作権も抵当権の目的にできる(369条2項)。抵当地に後から建った建物は、所有者が占有の権利を抵当権者に対抗できる場合を除き一括して競売できるが、優先権は土地の代価だけ(389条1項・2項)。",
  ],
  choices: [
    {
      segments: [
        "地上権や永小作権も、抵当権の目的とすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "地上権と永小作権は抵当権の目的になるから", correct: true },
        { text: "抵当権の目的は所有権に限られるから", correct: false },
        { text: "登記できる権利でも担保にできないから", correct: false },
      ],
      explanation:
        "不動産のほか、地上権と永小作権にも設定できます。根拠: 369条2項",
    },
    {
      segments: [
        "抵当権の設定後に抵当地に建てられ、所有者が抵当権者に対抗できる占有の権利を持たない建物は、土地と一括して競売でき、",
        "抵当権者は建物の代価についても優先権を行使できる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "優先権は土地の代価にしか及ばないから", correct: true },
        { text: "建物の代価にも当然に及ぶから", correct: false },
        { text: "建物は競売の対象にできないから", correct: false },
      ],
      explanation:
        "一括競売をしても、優先権は土地の代価だけです。根拠: 389条1項・2項",
    },
    {
      segments: [
        "抵当権者に対抗できない賃貸借により、競売手続の開始前から抵当建物を使用する者は、",
        "買受人の買受けの時から1年を経過するまで、建物を引き渡さなくてよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "猶予の期間は6か月だから", correct: true },
        { text: "直ちに引き渡さなければならないから", correct: false },
        { text: "猶予の期間は3か月だから", correct: false },
      ],
      explanation:
        "明渡しの猶予は、買受けの時から6か月です。根拠: 395条1項",
    },
    {
      segments: [
        "登記をした賃貸借は、それより前に登記をした抵当権者の全員が同意すれば、",
        "同意の登記がなくても、その抵当権者に対抗することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "同意の登記も必要だから", correct: true },
        { text: "抵当権者1人の同意で足りるから", correct: false },
        { text: "賃借人への引渡しがあれば足りるから", correct: false },
      ],
      explanation:
        "全員の同意と、その同意の登記が必要です。根拠: 387条1項",
    },
  ],
};
