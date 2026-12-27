import type { Question } from "@/types";

/** q292 代位の要件と、行使できる範囲・一部代位(○1つ) */
export const benzaiDaii: Question = {
  id: "q292",
  topicId: "q292",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #905)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「かくにんしてtrueにして」(別セッション経由)で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q292",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "弁済による代位",
  law: "民法499条・500条・501条・502条",
  scenario: "弁済による代位について、次の記述を判定せよ。",
  lesson: [
    "債務者のために弁済をした人は、債権者に代位する。",
    "正当な利益のない人が代位を債務者に対抗するには、債権譲渡と同じ対抗要件(通知か承諾)が必要。",
    "代位した人は、求償できる範囲で、債権の効力と担保の権利を行使できる。",
    "第三取得者は、保証人や物上保証人には代位しない。",
    "一部だけ弁済したときは、債権者の同意を得て、債権者とともに権利を行使する。",
  ],
  choices: [
    {
      segments: [
        "債務者のために弁済をした者は、",
        "債権者の承諾を得なければ、債権者に代位できない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "弁済をすれば、債権者の承諾がなくても代位するから",
          correct: true,
        },
        {
          text: "代位には、裁判所の許可が必要だから",
          correct: false,
        },
        {
          text: "代位には、いつも債権者の承諾がいるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。承諾は要件ではありません(499条)。",
    },
    {
      segments: [
        "弁済をするについて正当な利益を有しない者が債権者に代位した場合は、",
        "債権者からの通知か債務者の承諾がなければ、債務者に対抗できない。",
      ],
      correct: true,
      reasons: [
        {
          text: "正当な利益がない人の代位には、債権譲渡の対抗要件が準用されるから",
          correct: true,
        },
        {
          text: "弁済をすれば、何の手続もなく対抗できるから",
          correct: false,
        },
        {
          text: "対抗要件は、登記だけに限られるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(500条、467条)。",
    },
    {
      segments: [
        "債務者から担保の不動産を譲り受けた第三取得者は、債務を弁済すると、",
        "保証人に対して債権者に代位することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "第三取得者は、保証人や物上保証人に代位しないから",
          correct: true,
        },
        {
          text: "第三取得者は、保証人より先に守られるから",
          correct: false,
        },
        {
          text: "保証人への代位は、誰でもできるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。代位しません(501条3項1号)。",
    },
    {
      segments: [
        "債権の一部について代位弁済があった場合、代位した者は、",
        "債権者の同意がなくても、単独でその権利を行使できる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "一部の代位では、債権者の同意を得て債権者とともに行使するから",
          correct: true,
        },
        {
          text: "一部でも弁済すれば、単独で全部を行使できるから",
          correct: false,
        },
        {
          text: "一部の弁済では、代位はまったく生じないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。債権者の同意が必要です(502条1項)。",
    },
  ],
};
