import type { Question } from "@/types";

/** q393 業務処理の原則と従業者の教育(宅地建物取引業法31条・31条の2・75条の2)。Issue #848 */
export const gyoumuGensoku2: Question = {
  id: "q393",
  topicId: "q298",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「q390〜q394をtrueにして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q393 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "業務処理の原則と従業者の教育",
  law: "宅地建物取引業法31条・31条の2・75条の2",
  scenario:
    "宅地建物取引業者の業務の原則や研修について、次の記述を判定せよ。",
  lesson: [
    "業務の原則。取引の関係者に対し、信義を旨とし、誠実に業務を行う(31条1項)。取引一任代理等をするときは、投機的取引の抑制が図られるよう配慮する(同条2項)。",
    "教育と研修。宅建業者は、従業者に必要な教育を行うよう努める(31条の2)。宅建業者を社員とする一般社団法人は、体系的な研修を行うよう努める(75条の2)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者は、従業者に対し、その業務を適正に実施させるため、必要な教育を行うよう努めなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "従業者の教育は、宅建業者の努力義務だから", correct: true },
        { text: "従業者の教育は、保証協会だけの役割だから", correct: false },
        { text: "教育について、法律に定めはないから", correct: false },
      ],
      explanation:
        "その通り(31条の2)。",
    },
    {
      segments: [
        "宅地建物取引業者を直接又は間接の社員とする一般社団法人は、宅地建物取引士等が必要な知識や能力を習得できるよう、体系的な研修を実施するよう努めなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "そのような法人には、研修を実施する努力義務があるから", correct: true },
        { text: "研修を実施できるのは、国土交通大臣だけだから", correct: false },
        { text: "研修は、宅建士が個人で行うものと定められているから", correct: false },
      ],
      explanation:
        "その通り(75条の2)。",
    },
    {
      segments: [
        "宅地建物取引業者は、50条の2第1項に規定する取引一任代理等を行うに当たっては、投機的取引の抑制が図られるよう配慮しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "取引一任代理等では、投機的取引の抑制に配慮するから", correct: true },
        { text: "取引一任代理等では、利益を最大にすることだけを考えるから", correct: false },
        { text: "投機的取引の抑制は、行政だけの役割だから", correct: false },
      ],
      explanation:
        "その通り(31条2項)。",
    },
    {
      segments: [
        "宅地建物取引業者が、信義を旨とし誠実に業務を行うことは、",
        "法律上の義務ではなく、業界団体の自主的な目標にすぎない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "宅建業法が定める義務だから", correct: true },
        { text: "業界団体の規約だけに定めがあるから", correct: false },
        { text: "信義誠実は、宅建士だけの義務だから", correct: false },
      ],
      explanation:
        "誤り。宅建業法上の義務です(31条1項)。",
    },
  ],
};
