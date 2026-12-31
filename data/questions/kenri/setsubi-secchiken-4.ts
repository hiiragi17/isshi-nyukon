import type { Question } from "@/types";

/** q553 設備の設置権(償金と費用の負担)(民法213条の2・213条の3)。Issue #1196 */
export const setsubiSecchiken4: Question = {
  id: "q553",
  topicId: "q127",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q553 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "設備の設置権(償金と費用の負担)",
  law: "民法213条の2・213条の3",
  scenario:
    "電気、ガス又は水道水の供給などの継続的給付を受けるために、他の土地に設備を設置し、又は他人の設備を使用する場合に関して、次の記述を判定せよ。",
  lesson: [
    "償金と費用。他の土地に設備を設置する者は、土地の損害に償金を払う(1年ごとの支払も可。213条の2第5項)。他人の設備を使う者は、利益の割合に応じて設置・改築・修繕・維持の費用を負担する(7項)。",
    "分割の場合。分割で給付を受けられない土地が生じたときは、他の分割者の土地だけに設置でき、5項の償金は不要(213条の3第1項)。",
  ],
  choices: [
    {
      segments: [
        "他の土地に設備を設置する者は、その土地に損害が生じても、",
        "償金を支払う必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "土地の損害には、償金を支払うから", correct: true },
        { text: "償金が必要なのは、隣地が農地の場合だけだから", correct: false },
        { text: "損害は、土地の所有者が負担するから", correct: false },
      ],
      explanation:
        "誤り。その土地の損害に対して償金を支払わなければなりません(213条の2第5項)。",
    },
    {
      segments: [
        "他の土地に設備を設置する者は、その土地の損害に対する償金を、1年ごとに支払うことができる。",
      ],
      correct: true,
      reasons: [
        { text: "1年ごとの支払が認められているから", correct: true },
        { text: "償金は、必ず一括で支払うから", correct: false },
        { text: "償金の支払は、任意だから", correct: false },
      ],
      explanation:
        "その通り(213条の2第5項ただし書)。",
    },
    {
      segments: [
        "他人が所有する設備を使用する者は、",
        "その設備の修繕や維持の費用を負担する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "利益を受ける割合に応じて負担するから", correct: true },
        { text: "費用は、使用する者がすべて負担するから", correct: false },
        { text: "費用は、市町村が負担するから", correct: false },
      ],
      explanation:
        "誤り。利益の割合に応じて、設置・改築・修繕・維持の費用を負担します(213条の2第7項)。",
    },
    {
      segments: [
        "土地の分割によって継続的給付を受けられなくなった土地の所有者が、他の分割者の土地に設備を設置するときは、",
        "その土地の損害に対する償金を必ず支払わなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "分割の場合は、この償金が不要だから", correct: true },
        { text: "分割の場合は、設置そのものができないから", correct: false },
        { text: "償金は、分割していない第三者に支払うから", correct: false },
      ],
      explanation:
        "誤り。213条の2第5項は適用されません(213条の3第1項)。",
    },
  ],
};
