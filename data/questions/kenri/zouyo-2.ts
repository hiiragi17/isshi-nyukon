import type { Question } from "@/types";

/** q345 贈与の成立と解除(民法549条・550条・551条)。Issue #848 */
export const zouyo2: Question = {
  id: "q345",
  topicId: "q144",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「Trueにしてレビュー通ったらマージして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q345 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "贈与の成立と解除",
  law: "民法549条・550条・551条",
  scenario:
    "Aは、Bに対し、自己の財産を無償で与えることにした。",
  lesson: [
    "成立と解除。贈与は、あげる意思の表示と、相手の受諾で効力が生じる(549条)。書面によらない贈与は、各当事者が解除できる。ただし、履行の終わった部分は解除できない(550条)。",
    "引渡し。贈与者は、目的として特定した時の状態で引き渡すと約束したものと推定する。負担付贈与では、負担の限度で、売主と同じ担保責任を負う(551条)。",
  ],
  choices: [
    {
      segments: [
        "AがBに財産を与える意思を表示すれば、",
        "Bが受諾をしなくても、贈与は効力を生ずる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "贈与は、相手方が受諾をすることによって効力を生ずるから", correct: true },
        { text: "贈与は、贈与者の一方的な意思表示だけで成立するから", correct: false },
        { text: "贈与は、目的物を引き渡すまで効力を生じないから", correct: false },
      ],
      explanation:
        "誤り。もらう側の受諾が必要です(民法549条)。",
    },
    {
      segments: [
        "AB間の贈与が書面によらない場合、Bも、履行の終わっていない部分については、解除をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "書面によらない贈与は、各当事者が解除をすることができるから", correct: true },
        { text: "解除ができるのは、贈与者に限られるから", correct: false },
        { text: "受贈者が解除するには、贈与者の承諾が必要だから", correct: false },
      ],
      explanation:
        "その通り。あげる側だけでなく、もらう側も解除できます(民法550条)。",
    },
    {
      segments: [
        "Aは、贈与の目的である物を、贈与の目的として特定した時の状態で引き渡すことを約したものと推定される。",
      ],
      correct: true,
      reasons: [
        { text: "贈与者は、目的として特定した時の状態で引き渡すことを約したものと推定されるから", correct: true },
        { text: "贈与者は、常に新品の状態にして引き渡す義務を負うから", correct: false },
        { text: "贈与者は、目的物の状態について何も約したことにならないから", correct: false },
      ],
      explanation:
        "その通り。特定した時の状態で渡せばよい、と推定されます(民法551条1項)。",
    },
    {
      segments: [
        "AB間の贈与が負担付贈与である場合、Aは、その負担の限度において、売主と同じく担保の責任を負う。",
      ],
      correct: true,
      reasons: [
        { text: "負担付贈与の贈与者は、負担の限度で、売主と同じ担保責任を負うから", correct: true },
        { text: "贈与は無償なので、贈与者が担保責任を負うことはないから", correct: false },
        { text: "負担付贈与の贈与者は、負担を超える全額について責任を負うから", correct: false },
      ],
      explanation:
        "その通り。負担がある分だけ、売主に近い責任を負います(民法551条2項)。",
    },
  ],
};
