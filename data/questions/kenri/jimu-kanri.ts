import type { Question } from "@/types";

/** q272 事務管理と不当利得の返還(○3つ) */
export const jimuKanri: Question = {
  id: "q272",
  topicId: "q272",
  verified: false,
  source: {
    level: "unverified",
    note: "新規追加(Issue #881)。2026-12-26 に AI が一次ソースの原文を取得して下書き照合した。記録は docs/verification/kenri-verification.md の q272",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    driftChecked: "unchecked",
  },
  category: "権利関係(民法)",
  topic: "事務管理・不当利得",
  law: "民法697条・699条・702条・704条・705条・708条",
  scenario: "事務管理と不当利得に関する次の記述を判定せよ。",
  lesson: [
    "義務がないのに他人の事務を始めた者は、本人の利益に合う方法で管理する。",
    "始めたことは、遅れずに本人へ通知する。",
    "本人のための有益な費用は、返してもらえる。",
    "不法な原因で渡した物は、原則として返してもらえない。",
  ],
  choices: [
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
        "管理者が本人のために有益な費用を支出したときは、",
        "本人に対し、その償還を請求することができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "有益な費用の償還が認められているから",
          correct: true,
        },
        {
          text: "義務のない管理には、費用を請求できないから",
          correct: false,
        },
        {
          text: "請求できるのは、報酬だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り。本人の意思に反する場合は範囲が限られます(702条)。",
    },
    {
      segments: [
        "法律上の原因がないことを知りながら利益を受けた者は、",
        "利益が残っている限度で返せば足り、利息を付ける必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "悪意の受益者は、利益に利息を付けて返すから",
          correct: true,
        },
        {
          text: "悪意の受益者は、何も返さなくてよいから",
          correct: false,
        },
        {
          text: "悪意の受益者は、利益の2倍を返すから",
          correct: false,
        },
      ],
      explanation:
        "誤り。利息を付け、損害があれば賠償もします(704条)。",
    },
    {
      segments: [
        "不法な原因のために給付をした者は、不法な原因が受益者だけにあるときを除き、",
        "その給付した物の返還を請求することができない。",
      ],
      correct: true,
      reasons: [
        {
          text: "自ら不法に関わった者の返還請求は、認められないから",
          correct: true,
        },
        {
          text: "不法な原因の給付は、いつでも返してもらえるから",
          correct: false,
        },
        {
          text: "返還できないのは、金銭の給付だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り。これを不法原因給付といいます(708条)。",
    },
  ],
};
