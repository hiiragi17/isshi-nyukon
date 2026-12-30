import type { Question } from "@/types";

/** q459 地役権(承役地・共有)(民法284条・287条・288条・289条)。Issue #1096 */
export const chiekiken3: Question = {
  id: "q459",
  topicId: "q126",
  addedAt: "2026-12-30",
  verified: false,
  source: {
    level: "unverified",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と見比べて作問した(AIの下書き照合。人は確認していない)。kenri-verification.md q459 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "unchecked",
  },
  category: "権利関係(民法)",
  topic: "地役権(承役地・共有)",
  law: "民法284条・287条・288条・289条",
  scenario:
    "甲土地の便益のために乙土地(承役地)に地役権が設定されている場合などについて、次の記述を判定せよ。",
  lesson: [
    "承役地の側。所有者は、行使を妨げない範囲で、地役権のための工作物を使える。利益の割合に応じて費用を分担する(288条)。工作物の義務を負う所有者は、地役権に必要な部分の所有権を放棄して地役権者に移し、義務を免れることができる(287条)。",
    "時効。承役地の占有者が取得時効に必要な占有をすると、地役権は消滅する(289条)。地役権の取得時効を進めている共有者への更新は、地役権を行使する各共有者に対してしないと効力がない(284条2項)。",
  ],
  choices: [
    {
      segments: [
        "承役地の所有者は、地役権の行使を妨げない範囲内において、その行使のために承役地の上に設けられた工作物を使用することができる。",
      ],
      correct: true,
      reasons: [
        { text: "行使を妨げない範囲なら、工作物を使えるから", correct: true },
        { text: "工作物は、地役権者だけが使えるから", correct: false },
        { text: "使用するには、地役権者の承諾が必ず必要だから", correct: false },
      ],
      explanation:
        "その通り(288条1項)。",
    },
    {
      segments: [
        "工作物の修繕義務を負う承役地の所有者は、地役権に必要な土地の部分の所有権を放棄して地役権者に移転しても、",
        "その義務を免れることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "必要な部分の所有権を放棄すれば、義務を免れるから", correct: true },
        { text: "承役地の所有者は、所有権を放棄できないから", correct: false },
        { text: "放棄しても、移るのは地役権だけだから", correct: false },
      ],
      explanation:
        "誤り。免れます(287条)。",
    },
    {
      segments: [
        "承役地の占有者が取得時効に必要な要件を具備する占有をした場合でも、",
        "地役権は消滅しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "承役地が時効取得される占有があれば、地役権は消滅するから", correct: true },
        { text: "地役権は、どんな場合も消滅しないから", correct: false },
        { text: "地役権が消えるのは、地役権者が同意したときだけだから", correct: false },
      ],
      explanation:
        "誤り。消滅します(289条)。",
    },
    {
      segments: [
        "土地の共有者が地役権の取得時効を進めている場合、時効の更新は、地役権を行使する共有者の一人に対してすれば、",
        "すべての共有者について効力を生ずる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "更新は、行使する各共有者に対してしないと効力がないから", correct: true },
        { text: "共有者に対しては、時効を更新できないから", correct: false },
        { text: "一人に対する更新は、その持分の分だけ効力があるから", correct: false },
      ],
      explanation:
        "誤り。各共有者に対してします(284条2項)。",
    },
  ],
};
