import type { Question } from "@/types";

/** q385 履行に代わる賠償と金銭債務(民法415条2項・419条・422条)。Issue #848 */
export const songaiBaishou2: Question = {
  id: "q385",
  topicId: "q332",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてレビュー通ったらマージして次へ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q385 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "履行に代わる賠償と金銭債務",
  law: "民法415条2項・419条・422条",
  scenario:
    "債務不履行による損害賠償について考える。",
  lesson: [
    "履行に代わる損害賠償。損害賠償を請求できる場合で、履行が不能なとき、債務者が履行を拒む意思を明確に示したとき、契約が解除されたか解除権が生じたときは、履行の代わりの賠償を請求できる(415条2項)。",
    "金銭債務と代位。金銭の支払が遅れたときの賠償額は法定利率で決め、約定利率の方が高ければ約定利率による。債権者は損害を証明しなくてよく、債務者は不可抗力を理由にできない(419条)。債権者が目的の物や権利の価額を全部受け取ると、債務者がその物や権利について当然に代位する(422条)。",
  ],
  choices: [
    {
      segments: [
        "損害賠償を請求することができる場合において、債務者がその債務の履行を拒絶する意思を明確に表示したときは、債権者は、債務の履行に代わる損害賠償を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "はっきり履行を拒んだときは、代わりの賠償を請求できるから", correct: true },
        { text: "代わりの賠償は、履行が不能な場合しか請求できないから", correct: false },
        { text: "拒絶があると、債権者は賠償を請求できなくなるから", correct: false },
      ],
      explanation:
        "その通り。履行が可能でも、明確に拒めば請求できます(民法415条2項2号)。",
    },
    {
      segments: [
        "金銭の給付を目的とする債務の不履行については、",
        "債権者は、損害を証明しなければ、損害賠償を請求することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "金銭債務の遅れは、損害の証明がいらないから", correct: true },
        { text: "金銭債務の遅れは、賠償の対象にならないから", correct: false },
        { text: "証明に加えて、裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "誤り。損害の証明は不要です(民法419条2項)。",
    },
    {
      segments: [
        "金銭の給付を目的とする債務の債務者は、支払が遅れた原因が不可抗力であるときは、",
        "不可抗力を抗弁として、損害賠償の責任を免れることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "金銭債務は、不可抗力を理由にできないから", correct: true },
        { text: "不可抗力の場合は、元本の支払も不要だから", correct: false },
        { text: "不可抗力の場合は、賠償額が必ず2倍になるから", correct: false },
      ],
      explanation:
        "誤り。不可抗力を抗弁にできません(民法419条3項)。",
    },
    {
      segments: [
        "債権者が、損害賠償として、債権の目的である物の価額の全部の支払を受けた場合でも、",
        "債務者は、その物について債権者に代位しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "価額の全部を払えば、債務者は当然に代位するから", correct: true },
        { text: "代位するには、債権者の書面の承諾が必要だから", correct: false },
        { text: "代位するのは、債務者ではなく保証人だけだから", correct: false },
      ],
      explanation:
        "誤り。債務者は当然に代位します(民法422条)。",
    },
  ],
};
