import type { Question } from "@/types";

/** q485 契約不適合責任(解除・損害賠償と特約)(民法563条・564条・565条・572条)。Issue #1096 */
export const keiyakuFutekigou3: Question = {
  id: "q485",
  topicId: "q40",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q485 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "契約不適合責任(解除・損害賠償と特約)",
  law: "民法563条・564条・565条・572条",
  scenario:
    "売買の目的物や権利が契約の内容に適合しない場合(買主の責めに帰すべき事由はないものとする。)について、次の記述を判定せよ。",
  lesson: [
    "催告なしの減額。特定の日時や一定の期間内に履行しないと目的を達せない場合で、売主が追完をしないまま時期を過ぎたときは、催告なしで代金減額を請求できる(563条2項3号)。",
    "他の手段と特約。追完や減額の規定は、損害賠償と解除を妨げない(564条)。権利の不適合にも準用する(565条)。担保責任を負わない特約をしても、知りながら告げなかった事実の責任は免れない(572条)。",
  ],
  choices: [
    {
      segments: [
        "契約の性質により、特定の日時に履行をしなければ契約をした目的を達することができない場合に、売主が履行の追完をしないでその時期を経過したときは、買主は、催告をすることなく、直ちに代金の減額を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "時期を過ぎれば、催告をしても意味がないから", correct: true },
        { text: "代金の減額には、常に催告が要るから", correct: false },
        { text: "代金の減額は、裁判でしか請求できないから", correct: false },
      ],
      explanation:
        "その通り(563条2項3号)。",
    },
    {
      segments: [
        "買主は、代金の減額を請求することができる場合には、",
        "民法415条の規定による損害賠償を請求することは一切できない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "追完や減額の規定は、損害賠償の請求を妨げないから", correct: true },
        { text: "損害賠償は、解除をした場合にしか請求できないから", correct: false },
        { text: "契約不適合では、損害賠償の制度がないから", correct: false },
      ],
      explanation:
        "誤り。要件を満たせば請求できます(564条)。",
    },
    {
      segments: [
        "売主が買主に移転した権利が契約の内容に適合しない場合、買主は、",
        "履行の追完を請求することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "権利の不適合にも、追完の規定が準用されるから", correct: true },
        { text: "権利の不適合は、常に契約が無効になるから", correct: false },
        { text: "権利の不適合には、解除しか認められないから", correct: false },
      ],
      explanation:
        "誤り。請求できます(565条・562条)。",
    },
    {
      segments: [
        "売主は、担保の責任を負わない旨の特約をしたときは、知りながら買主に告げなかった事実についても、",
        "その責任を免れる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "知りながら告げなかった事実は、免責されないから", correct: true },
        { text: "担保責任を負わない特約は、常に無効だから", correct: false },
        { text: "特約があれば、どんな場合も免責されるから", correct: false },
      ],
      explanation:
        "誤り。免れません(572条)。",
    },
  ],
};
