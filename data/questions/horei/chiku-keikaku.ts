import type { Question } from "@/types";

/** q254 地区計画と地区整備計画の定め方(○1つ) */
export const chikuKeikaku: Question = {
  id: "q254",
  topicId: "q48",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #859)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認したらtrueにしていい」で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q254",
  },
  lawVersion: {
    revisionId: "343AC0000000100_20250604_507AC0000000051",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2025-06-04",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日と基準日が一致しないので checked。",
  },
  category: "法令上の制限",
  topic: "都市計画",
  law: "都市計画法12条の4・12条の5",
  scenario: "都市計画法の地区計画に関する次の記述を判定せよ。",
  lesson: [
    "地区計画は、都市計画区域について定める。",
    "地区整備計画を定められない特別の事情があるときは、定めなくてもよい。",
    "市街化調整区域の地区整備計画では、容積率の最低限度などは定められない。",
  ],
  choices: [
    {
      segments: [
        "地区計画の区域の全部又は一部について地区整備計画を定めることができない特別の事情があるときは、",
        "その区域について地区整備計画を定めることを要しない。",
      ],
      correct: true,
      reasons: [
        {
          text: "特別の事情があるときは、定めなくてよいとされているから",
          correct: true,
        },
        {
          text: "地区整備計画は、どんな場合も同時に定めなければならないから",
          correct: false,
        },
        {
          text: "地区整備計画が定められないと、地区計画自体を定められないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。事情があるときは、定めないことができます(12条の5第8項)。",
    },
    {
      segments: [
        "市街化調整区域内において定められる地区整備計画には、",
        "建築物の容積率の最低限度を定めることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "市街化調整区域では、容積率の最低限度は定められる事項から除かれているから",
          correct: true,
        },
        {
          text: "容積率の最低限度は、どの区域の地区整備計画でも定められないから",
          correct: false,
        },
        {
          text: "市街化調整区域には、地区計画を定めることができないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。調整区域では、容積率の下限は定められません(12条の5第7項)。",
    },
    {
      segments: [
        "地区計画は、",
        "都市計画区域のほか、準都市計画区域についても定めることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "地区計画は、都市計画区域について定めるものだから",
          correct: true,
        },
        {
          text: "地区計画は、市街化区域だけに定めるものだから",
          correct: false,
        },
        {
          text: "地区計画は、都市計画区域の外だけに定めるものだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。準都市計画区域には定められません(12条の4第1項)。",
    },
    {
      segments: [
        "地区整備計画では、建築物の容積率や建蔽率の制限は定められるが、",
        "建築物等の用途の制限を定めることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "建築物等の用途の制限も、定めることができる事項だから",
          correct: true,
        },
        {
          text: "用途の制限は、用途地域の都市計画でしか定められないから",
          correct: false,
        },
        {
          text: "地区整備計画では、道路などの地区施設しか定められないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。用途の制限も定められます(12条の5第7項2号)。",
    },
  ],
};
