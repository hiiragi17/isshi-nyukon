import type { Question } from "@/types";

/** q210 区分所有の管理者と管理組合法人(解任・報告・理事)(○3つ) */
export const kubunShoyuu5: Question = {
  id: "q210",
  topicId: "q58",
  addedAt: "2026-12-25",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #806)。2026-12-25 に AI が一次ソースの原文を取得して下書き照合した。2026-12-25 に AI が4肢とレッスンを原文と見比べ直し、hiiragi17 の指示(別のチャットから中継された「確認したらtrue にして」)で verified: true にした。人が原文を確認したことは記録していない。記録は docs/verification/kenri-verification.md の q210",
  },
  lawVersion: {
    revisionId: "337AC0000000069_20260401_507AC0000000047",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "区分所有法",
  law: "区分所有法25条2項・43条・49条1項・6項",
  scenario:
    "建物の区分所有等に関する次の記述を判定せよ。",
  lesson: [
    "管理者に不正な行為などがあるときは、各区分所有者は、裁判所に解任を請求できる(25条2項)。",
    "管理者は、集会で、毎年1回一定の時期に事務の報告をする(43条)。",
    "管理組合法人には、理事を置かなければならない(49条1項)。",
    "理事の任期は2年。規約で、3年以内の別の期間を定めることができる(49条6項)。",
  ],
  choices: [
    {
      segments: [
        "管理者に不正な行為その他その職務を行うに適しない事情があるときは、",
        "各区分所有者は、",
        "その解任を裁判所に請求することができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "管理者に不正な行為などがあるときは、各区分所有者が解任を裁判所に請求できると定められているから",
          correct: true,
        },
        {
          text: "管理者の解任は集会の決議でしかできず、裁判所に請求することはできないから",
          correct: false,
        },
        {
          text: "解任を裁判所に請求できるのは、区分所有者の過半数がまとまった場合に限られるから",
          correct: false,
        },
      ],
      explanation:
        "その通り。管理者に不正な行為などがあれば、区分所有者は1人でも裁判所に解任を請求できます(区分所有法25条2項)。",
    },
    {
      segments: [
        "管理組合法人の理事の任期は、",
        "規約で定めれば、",
        "5年とすることができる。",
      ],
      correct: false,
      wrongIndex: 2,
      reasons: [
        {
          text: "理事の任期は2年で、規約で3年以内において別段の期間を定めたときはその期間とすると定められているから",
          correct: true,
        },
        {
          text: "理事の任期は2年と定められていて、規約でも変えることができないから",
          correct: false,
        },
        {
          text: "理事の任期は法律に定めがなく、規約で自由に決められるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。規約で別の期間を定められるのは、3年以内です(区分所有法49条6項)。",
    },
    {
      segments: [
        "管理者は、",
        "集会において、毎年1回一定の時期に、",
        "その事務に関する報告をしなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "管理者は、集会において毎年1回一定の時期に事務の報告をしなければならないと定められているから",
          correct: true,
        },
        {
          text: "管理者の報告は、区分所有者から請求があったときだけすれば足りるから",
          correct: false,
        },
        {
          text: "管理者は、書面を掲示すれば、集会で報告する必要はないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。管理者は、毎年1回、集会で事務の報告をします(区分所有法43条)。",
    },
    {
      segments: [
        "管理組合法人には、",
        "理事を",
        "置かなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "管理組合法人には、理事を置かなければならないと定められているから",
          correct: true,
        },
        {
          text: "理事を置くかどうかは、規約で自由に決められるから",
          correct: false,
        },
        {
          text: "管理組合法人は、管理者を置けば理事を置かなくてよいから",
          correct: false,
        },
      ],
      explanation:
        "その通り。管理組合法人には、理事が必ず必要です(区分所有法49条1項)。",
    },
  ],
};
