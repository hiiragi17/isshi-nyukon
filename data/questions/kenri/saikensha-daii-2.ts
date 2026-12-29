import type { Question } from "@/types";

/** q371 代位行使できる権利と範囲(民法423条・423条の2・423条の4・423条の6)。Issue #848 */
export const saikenshaDaii2: Question = {
  id: "q371",
  topicId: "q270",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q371 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "代位行使できる権利と範囲",
  law: "民法423条・423条の2・423条の4・423条の6",
  scenario:
    "Aは、Bに対して金銭債権を持っている。Aは、Bの権利を代わりに行使しようとしている。",
  lesson: [
    "行使できない権利と範囲。債務者の一身に専属する権利と、差押えを禁じられた権利は代位できない(423条1項)。目的が可分なら、自分の債権の額の限度で行使する(423条の2)。",
    "相手方と訴訟。相手方は、債務者に言える抗弁を債権者にも言える(423条の4)。代位の訴えを起こしたら、遅滞なく債務者に訴訟告知をする(423条の6)。",
  ],
  choices: [
    {
      segments: [
        "代位して行使する権利の目的が可分であるときでも、",
        "Aは、自分の債権の額を超えて、その権利の全部を行使することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "可分なら、自分の債権の額の限度でしか行使できないから", correct: true },
        { text: "可分な権利は、そもそも代位して行使できないから", correct: false },
        { text: "債権の額の半分までしか行使できないから", correct: false },
      ],
      explanation:
        "誤り。自分の債権の額が限度です(民法423条の2)。",
    },
    {
      segments: [
        "Aが代位して行使した場合、その相手方は、",
        "Bに対して主張することができる抗弁があっても、Aに対抗することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相手方は、債務者への抗弁を債権者にも主張できるから", correct: true },
        { text: "代位されると、相手方の抗弁はすべて消えるから", correct: false },
        { text: "抗弁を主張するには、債権者の承諾が必要だから", correct: false },
      ],
      explanation:
        "誤り。Bに言えることはAにも言えます(民法423条の4)。",
    },
    {
      segments: [
        "Aは、代位して行使する権利に係る訴えを提起したときは、遅滞なく、Bに対して訴訟告知をしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "代位の訴えを起こした債権者には、訴訟告知の義務があるから", correct: true },
        { text: "訴訟告知は、判決が確定した後にすれば足りるから", correct: false },
        { text: "債務者には、知らせる必要がないから", correct: false },
      ],
      explanation:
        "その通り。債務者にも訴訟を知らせます(民法423条の6)。",
    },
    {
      segments: [
        "差押えを禁じられた権利であっても、",
        "Aは、自分の債権を保全するため必要があれば、代わりに行使することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "差押えを禁じられた権利は、代位の対象にならないから", correct: true },
        { text: "差押えを禁じられた権利は、裁判所の許可があれば代位できるから", correct: false },
        { text: "差押えを禁じられた権利だけが、代位の対象になるから", correct: false },
      ],
      explanation:
        "誤り。差押え禁止の権利は代位できません(民法423条1項ただし書)。",
    },
  ],
};
