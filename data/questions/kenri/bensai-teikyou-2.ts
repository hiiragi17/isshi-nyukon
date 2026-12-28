import type { Question } from "@/types";

/** q354 弁済の提供の効果と方法(民法413条の2・492条・493条)。Issue #848 */
export const bensaiTeikyou2: Question = {
  id: "q354",
  topicId: "q277",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「#986はtrueにしてレビュー通ったらマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q354 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "弁済の提供の効果と方法",
  law: "民法413条の2・492条・493条",
  scenario:
    "Aは、Bに対して、ある債務を負っている。",
  lesson: [
    "提供の効果と方法。提供の時から、不履行の責任を免れる(492条)。原則は現実の提供。債権者があらかじめ受領を拒むか、債権者の行為が必要なときは、準備の通知と受領の催告で足りる(493条)。",
    "遅滞中の不能。債務者が遅滞している間に、当事者双方の責任でない事由で履行できなくなったら、債務者の責任とみなす(413条の2第1項)。",
  ],
  choices: [
    {
      segments: [
        "Aは、弁済の提供の時から、債務を履行しないことによって生ずべき責任を免れる。",
      ],
      correct: true,
      reasons: [
        { text: "債務者は、弁済の提供の時から不履行の責任を免れるから", correct: true },
        { text: "責任を免れるのは、債権者が受け取った時からだから", correct: false },
        { text: "提供をしても、供託をしなければ責任は免れないから", correct: false },
      ],
      explanation:
        "その通り。提供すれば、不履行の責任は負いません(民法492条)。",
    },
    {
      segments: [
        "弁済の提供は、原則として、債務の本旨に従って現実にしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "弁済の提供は、債務の本旨に従った現実の提供が原則だから", correct: true },
        { text: "提供は、原則として口頭で足りるから", correct: false },
        { text: "提供の内容は、債務者が自由に決めてよいから", correct: false },
      ],
      explanation:
        "その通り。原則は現実の提供です(民法493条本文)。",
    },
    {
      segments: [
        "債務の履行についてBの行為が必要な場合でも、",
        "Aは、現実の提供をしなければ、弁済の提供をしたことにならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "債権者の行為を要するときは、準備の通知と受領の催告で足りるから", correct: true },
        { text: "現実の提供は、どのような場合にも省略できないから", correct: false },
        { text: "債権者の行為が必要なときは、何もしなくても提供になるから", correct: false },
      ],
      explanation:
        "誤り。準備をしたと通知して、受領を催告すれば足ります(民法493条ただし書)。",
    },
    {
      segments: [
        "Aが債務について遅滞の責任を負っている間に、双方の責めに帰することができない事由で履行が不能となったときは、その不能は、Aの責めに帰すべき事由によるものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "遅滞中の不能は、債務者の責めに帰すべき事由によるものとみなされるから", correct: true },
        { text: "双方に責任がなければ、遅滞中でも債務者は責任を負わないから", correct: false },
        { text: "遅滞中の不能は、債権者の責任とみなされるから", correct: false },
      ],
      explanation:
        "その通り。遅れている間の不能は、債務者の責任になります(民法413条の2第1項)。",
    },
  ],
};
