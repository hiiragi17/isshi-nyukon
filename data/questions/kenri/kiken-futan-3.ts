import type { Question } from "@/types";

/** q415 同時履行の抗弁と危険の移転(民法533条・536条・567条)。Issue #848 */
export const kikenFutan3: Question = {
  id: "q415",
  topicId: "q61",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の５問は確認してtrueにしてまたレビューを通してからマージ」(別セッションから中継)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q415 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "同時履行の抗弁と危険の移転",
  law: "民法533条・536条・567条",
  scenario:
    "AがBに建物を売却する契約に関する次の記述を判定せよ。なお、特約はないものとする。",
  lesson: [
    "同時履行。相手方が債務の履行を提供するまでは、自分の債務の履行を拒める。相手方の債務が弁済期にないときは拒めない(533条)。",
    "危険。双方に帰責事由がない履行不能なら、債権者は反対給付を拒める。債権者に帰責事由があれば拒めない(536条)。引渡し後や、売主が契約に適合する建物の引渡しを提供したのに買主が受領を拒んだ後に、双方の帰責事由なく滅失等したときは、買主は代金の支払を拒めない(567条)。",
  ],
  choices: [
    {
      segments: [
        "A・B双方の債務が弁済期にある場合、Bは、Aが建物の引渡しの債務の履行を提供するまで、代金の支払を拒むことができる。",
      ],
      correct: true,
      reasons: [
        { text: "相手方が履行を提供するまでは、拒めるから", correct: true },
        { text: "代金の支払は、常に引渡しより先に行うから", correct: false },
        { text: "拒めるのは、裁判で認められた場合だけだから", correct: false },
      ],
      explanation:
        "その通り(533条)。",
    },
    {
      segments: [
        "Aが引渡しの債務の履行を提供する前に、A・B双方の責めに帰することができない事由で建物が滅失し、引渡しができなくなった場合、Bは、代金の支払を拒むことができる。",
      ],
      correct: true,
      reasons: [
        { text: "双方に帰責事由がない不能では、反対給付を拒めるから", correct: true },
        { text: "契約した時点で、滅失の危険はBに移るから", correct: false },
        { text: "代金債務は、滅失と関係なく常に履行するから", correct: false },
      ],
      explanation:
        "その通り(536条1項)。",
    },
    {
      segments: [
        "AがBに建物を引き渡した後に、A・B双方の責めに帰することができない事由で建物が滅失した場合、Bは、代金の支払を拒むことができない。",
      ],
      correct: true,
      reasons: [
        { text: "引渡し後の危険は、買主が負うから", correct: true },
        { text: "登記が移るまでは、売主が危険を負うから", correct: false },
        { text: "引渡し後でも、滅失すれば代金は払わなくてよいから", correct: false },
      ],
      explanation:
        "その通り(567条1項)。",
    },
    {
      segments: [
        "Bの責めに帰すべき事由によって、Aが建物を引き渡すことができなくなった場合、",
        "Bは、代金の支払を拒むことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "債権者に帰責事由があるときは、反対給付を拒めないから", correct: true },
        { text: "不能になれば、理由を問わず拒めるから", correct: false },
        { text: "Aにも帰責事由があるものとみなされるから", correct: false },
      ],
      explanation:
        "誤り。Bに帰責事由があるので、拒めません(536条2項)。",
    },
  ],
};
