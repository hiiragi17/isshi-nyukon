import type { Question } from "@/types";

/** q298 信義誠実の原則・従業者の教育・研修(○1つ) */
export const gyoumuGensoku: Question = {
  id: "q298",
  topicId: "q298",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #912)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにして」で verified: true にした。人は原文を確認していない。記録は docs/verification/gyoho-verification.md の q298",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "宅建業法",
  topic: "業務処理の原則と従業者の教育",
  law: "宅地建物取引業法31条・31条の2・75条の2",
  scenario: "宅地建物取引業者の業務の原則や研修について、次の記述を判定せよ。",
  lesson: [
    "宅建業者は、取引の関係者に対し、信義を旨とし、誠実に業務を行う。",
    "宅建業者は、従業者に必要な教育を行うよう努める。",
    "宅建業者を社員とする一般社団法人は、宅建士などへの体系的な研修を行うよう努める。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者は、取引の関係者に対し、",
        "信義を旨とし、誠実にその業務を行わなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "信義誠実に業務を行うことは、宅建業者の義務だから",
          correct: true,
        },
        {
          text: "信義誠実は心構えで、法律に定めはないから",
          correct: false,
        },
        {
          text: "この義務を負うのは、宅建士だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り(31条1項)。",
    },
    {
      segments: [
        "宅地建物取引業者は、従業者に対し、業務を適正に実施させるための教育を行うことについて、",
        "努力義務も負わない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "宅建業者には、従業者を教育するよう努める義務があるから",
          correct: true,
        },
        {
          text: "教育は、従業者が自分で受けるものと定められているから",
          correct: false,
        },
        {
          text: "教育の努力義務を負うのは、保証協会だけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。必要な教育を行うよう努めます(31条の2)。",
    },
    {
      segments: [
        "宅地建物取引業者が信義を旨とし誠実に業務を行う義務は、",
        "依頼者に対して負うだけで、取引の相手方などに対しては負わない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "この義務の相手は、取引の関係者だから",
          correct: true,
        },
        {
          text: "宅建業者は、依頼者の利益だけを考えればよいから",
          correct: false,
        },
        {
          text: "相手方への義務は、宅建業者が売主のときだけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。「取引の関係者」に対する義務です(31条1項)。",
    },
    {
      segments: [
        "宅地建物取引業者を直接又は間接の社員とする一般社団法人は、宅地建物取引士等への体系的な研修の実施について、",
        "努力義務も負わない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "そのような法人には、体系的な研修を実施するよう努める義務があるから",
          correct: true,
        },
        {
          text: "研修は、国土交通大臣だけが実施するものだから",
          correct: false,
        },
        {
          text: "研修の実施は、法律に定めがないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。実施するよう努めます(75条の2)。",
    },
  ],
};
