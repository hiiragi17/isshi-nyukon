import type { Question } from "@/types";

/** q428 相殺(民法506条・507条・509条・510条)。Issue #848 */
export const sousai3: Question = {
  id: "q428",
  topicId: "q278",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「true にしてレビューを通ったらマージまで進めてよい」(別セッションから中継)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q428 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "相殺",
  law: "民法506条・507条・509条・510条",
  scenario:
    "AとBは、互いに金銭債権を持っている。次の記述を判定せよ。",
  lesson: [
    "方法と履行地。相殺は一方的な意思表示でする(506条1項)。履行地が異なっても相殺できるが、損害は賠償する(507条)。",
    "受働債権の制限。悪意の不法行為や生命・身体の侵害の賠償債務の債務者と、差押禁止債権の債務者は、相殺で対抗できない。前者は、債権を譲り受けた債権者には別(509条・510条)。",
  ],
  choices: [
    {
      segments: [
        "相殺は、双方の債務の履行地が異なるときでも、することができるが、相殺をする当事者は、これによって相手方に生じた損害を賠償しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "履行地が違っても相殺でき、損害は賠償するから", correct: true },
        { text: "履行地が異なると、相殺はできないから", correct: false },
        { text: "相殺できるが、損害の賠償は不要だから", correct: false },
      ],
      explanation:
        "その通り(507条)。",
    },
    {
      segments: [
        "相殺は、",
        "AとBの合意がなければ、することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相殺は、一方の意思表示でできるから", correct: true },
        { text: "相殺には、裁判所の許可が必要だから", correct: false },
        { text: "相殺は、弁済期が来れば意思表示なしに効力が生じるから", correct: false },
      ],
      explanation:
        "誤り。一方の意思表示でします(506条1項)。",
    },
    {
      segments: [
        "Aが悪意による不法行為に基づく損害賠償の債務をBに負う場合でも、譲り受けた債権ではないBの債権に対して、Aは、",
        "相殺をもって対抗することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "悪意の不法行為の賠償債務者は、相殺で対抗できないから", correct: true },
        { text: "不法行為の賠償債務は、どれも自由に相殺できるから", correct: false },
        { text: "相殺できないのは、被害者の側だから", correct: false },
      ],
      explanation:
        "誤り。対抗できません(509条1号)。",
    },
    {
      segments: [
        "Bの債権が差押えを禁じたものである場合でも、Aは、",
        "自分の債権で相殺して、Bに対抗することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "差押禁止債権の債務者は、相殺で対抗できないから", correct: true },
        { text: "差押えの禁止は、相殺に関係がないから", correct: false },
        { text: "対抗できないのは、Bの側だから", correct: false },
      ],
      explanation:
        "誤り。対抗できません(510条)。",
    },
  ],
};
