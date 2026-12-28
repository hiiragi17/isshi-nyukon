import type { Question } from "@/types";

/** q272 緊急事務管理・通知と非債弁済(○3つ) */
export const jimuKanri: Question = {
  id: "q272",
  topicId: "q143",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #881)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「True にして」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q272",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "事務管理・不当利得",
  law: "民法698条・699条・706条・707条",
  scenario: "事務管理と不当利得に関する次の記述を判定せよ。",
  lesson: [
    "義務がないのに、他人のために事務の管理を始めることを、事務管理という。",
    "急迫の危害を避けるための管理は、悪意や重大な過失がなければ賠償責任を負わない。",
    "期限前の弁済は、原則として返してもらえない。",
    "他人の債務を誤って払い、善意の債権者が証書を捨てたときなどは、返してもらえない。",
  ],
  choices: [
    {
      segments: [
        "本人の身体や財産に対する急迫の危害を免れさせるための事務管理をした者は、",
        "悪意または重大な過失がなければ、これによる損害を賠償する責任を負わない。",
      ],
      correct: true,
      reasons: [
        {
          text: "急場の救助では、責任が軽くされているから",
          correct: true,
        },
        {
          text: "事務管理をした者は、過失がなくても賠償するから",
          correct: false,
        },
        {
          text: "どんな場合も、責任は一切負わないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。緊急の場合は助けた人が守られます(698条)。",
    },
    {
      segments: [
        "義務がないのに他人のために事務の管理を始めた者は、",
        "本人が既に知っているときを除き、遅滞なくそのことを本人に通知しなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "管理を始めたことの通知が義務づけられているから",
          correct: true,
        },
        {
          text: "事務管理は、本人に秘密にするものだから",
          correct: false,
        },
        {
          text: "通知は、管理が終わった後にすれば足りるから",
          correct: false,
        },
      ],
      explanation:
        "その通り。本人が自分で対応できるようにします(699条)。",
    },
    {
      segments: [
        "弁済期の前の債務を、期限前だと知りながら弁済した者は、",
        "その給付したものの返還を請求することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "期限前でも債務はあるので、返還を請求できないから",
          correct: true,
        },
        {
          text: "期限前の弁済は無効なので、何度でも返してもらえるから",
          correct: false,
        },
        {
          text: "返還は、家庭裁判所の許可があればできるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。錯誤で払った場合は、債権者が得た利益を返します(706条)。",
    },
    {
      segments: [
        "他人の債務を自分の債務と勘違いして弁済した場合に、善意の債権者が証書を捨てたときは、",
        "弁済した者は、返還を請求することができない。",
      ],
      correct: true,
      reasons: [
        {
          text: "善意の債権者を守るため、返還できないとされているから",
          correct: true,
        },
        {
          text: "他人の債務の弁済は、いつでも返してもらえるから",
          correct: false,
        },
        {
          text: "返還できないのは、金銭以外の弁済だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り。弁済した人は本来の債務者に求償できます(707条)。",
    },
  ],
};
