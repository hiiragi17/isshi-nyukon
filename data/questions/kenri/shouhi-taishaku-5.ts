import type { Question } from "@/types";

/** q757 消費貸借(民法559条・562条・587条の2・589条・591条)。Issue #1408 */
export const shouhiTaishaku5: Question = {
  id: "q757",
  topicId: "q236",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「問題の続きも進めて」(2027-01-01。別のセッションに書かれ、このセッションに伝えられた指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q757 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "消費貸借",
  law: "民法559条・562条・587条の2・589条・591条",
  scenario:
    "Aが貸主、Bが借主の金銭その他の物の消費貸借に関して判定せよ。",
  lesson: [
    "書面でする消費貸借は合意で成立する(587条の2)。利息は特約がなければ請求できない(589条1項)。利息付きの契約には売買の規定が準用される(559条)。",
  ],
  choices: [
    {
      segments: [
        "書面でする消費貸借は、Aが目的物を引き渡すことを約し、Bが受け取った物と同じ種類、品質、数量の物を返すことを約することで効力を生ずる。",
      ],
      correct: true,
      reasons: [
        { text: "書面でする消費貸借は合意で成立するから", correct: true },
        { text: "書面があっても交付がなければ成立しないから", correct: false },
        { text: "公正証書でなければ成立しないから", correct: false },
      ],
      explanation:
        "書面でする場合は、引渡し前の合意で効力が生じます。根拠: 587条の2第1項",
    },
    {
      segments: [
        "返還の時期を定めなかったときは、Aは、相当の期間を定めて返還の催告をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "時期の定めがなければ催告して求めるから", correct: true },
        { text: "催告なしに直ちに返還を求めるから", correct: false },
        { text: "裁判で時期を決める必要があるから", correct: false },
      ],
      explanation:
        "期間を定めて返還を催告します。根拠: 591条1項",
    },
    {
      segments: [
        "利息の特約がある消費貸借で、引き渡された物の品質が契約の内容に適合しないときは、Bは、Aに対し、代替物の引渡しなどの履行の追完を請求できる(Bの責めに帰すべき事由による場合を除く)。",
      ],
      correct: true,
      reasons: [
        { text: "有償の契約には追完請求の規定が準用されるから", correct: true },
        { text: "消費貸借には追完の規定が適用されないから", correct: false },
        { text: "利息がある場合は請求できないから", correct: false },
      ],
      explanation:
        "利息付きは有償なので、追完請求の規定が準用されます。根拠: 559条・562条",
    },
    {
      segments: [
        "利息の特約がある場合、Aは、Bが金銭を受け取った日の",
        "翌日以後の利息に限って請求することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "受け取った日以後の利息を請求できるから", correct: true },
        { text: "契約の日以後の利息を請求できるから", correct: false },
        { text: "催告の日以後の利息に限られるから", correct: false },
      ],
      explanation:
        "利息は、受け取った日の分から請求できます。根拠: 589条2項",
    },
  ],
};
