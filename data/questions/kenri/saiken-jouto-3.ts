import type { Question } from "@/types";

/** q453 債権譲渡・相殺(民法466条・466条の6・508条・511条)。Issue #1096 */
export const saikenJouto3: Question = {
  id: "q453",
  topicId: "q60",
  addedAt: "2026-12-30",
  verified: false,
  source: {
    level: "unverified",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と見比べて作問した(AIの下書き照合。人は確認していない)。kenri-verification.md q453 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "unchecked",
  },
  category: "権利関係(民法)",
  topic: "債権譲渡・相殺",
  law: "民法466条・466条の6・508条・511条",
  scenario:
    "債権の譲渡と相殺について、次の記述を判定せよ。",
  lesson: [
    "譲渡。まだ発生していない債権も譲渡でき、譲受人は発生した債権を当然に取得する(466条の6)。譲渡制限を知る譲受人でも、債務者の不履行後に相当の期間を定めて譲渡人への履行を催告し、期間内に履行がなければ、債務者は履行を拒めなくなる(466条4項)。",
    "時効・差押えと相殺。時効で消えた債権も、消える前に相殺に適していれば相殺に使える(508条)。差押えを受けた債権の第三債務者は、差押え前に取得した債権による相殺を対抗できる(511条1項)。",
  ],
  choices: [
    {
      segments: [
        "債権の譲渡は、その意思表示の時に債権が現に発生していなくてもすることができ、その場合、譲受人は、発生した債権を当然に取得する。",
      ],
      correct: true,
      reasons: [
        { text: "将来の債権も譲渡でき、発生すれば譲受人が取得するから", correct: true },
        { text: "発生していない債権は、譲渡の対象にできないから", correct: false },
        { text: "発生した後に、改めて譲渡の意思表示が必要だから", correct: false },
      ],
      explanation:
        "その通り(466条の6)。",
    },
    {
      segments: [
        "時効によって消滅した債権が、その消滅以前に相殺に適するようになっていた場合には、その債権者は、相殺をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "消滅前に相殺に適していれば、相殺できるから", correct: true },
        { text: "時効で消えた債権は、どんな場合も使えないから", correct: false },
        { text: "相殺するには、相手方の承諾が必要だから", correct: false },
      ],
      explanation:
        "その通り(508条)。",
    },
    {
      segments: [
        "差押えを受けた債権の第三債務者は、差押え前に取得した債権による相殺をもって、差押債権者に対抗することができる。",
      ],
      correct: true,
      reasons: [
        { text: "差押え前に取得した債権なら、相殺を対抗できるから", correct: true },
        { text: "差押えがあると、相殺は一切対抗できないから", correct: false },
        { text: "対抗できるのは、差押え後に取得した債権だけだから", correct: false },
      ],
      explanation:
        "その通り(511条1項)。",
    },
    {
      segments: [
        "譲渡制限の特約を知る譲受人が、債務者の不履行後に相当の期間を定めて譲渡人への履行を催告し、期間内に履行がなかった場合でも、",
        "債務者は、特約を理由に譲受人への履行を拒むことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "催告の期間内に履行がなければ、債務者は拒めなくなるから", correct: true },
        { text: "特約を知る譲受人には、債権がそもそも移らないから", correct: false },
        { text: "譲受人は、譲渡人への催告ができないから", correct: false },
      ],
      explanation:
        "誤り。拒めなくなります(466条4項)。",
    },
  ],
};
