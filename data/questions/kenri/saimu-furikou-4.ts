import type { Question } from "@/types";

/** q511 債務不履行(履行不能・違約金・代償)(民法412条の2・420条・422条・422条の2)。Issue #1096 */
export const saimuFurikou4: Question = {
  id: "q511",
  topicId: "q41",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q511 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "債務不履行(履行不能・違約金・代償)",
  law: "民法412条の2・420条・422条・422条の2",
  scenario:
    "債務の不履行について、次の記述を判定せよ。",
  lesson: [
    "履行不能。取引上の社会通念などに照らして不能なときは、履行を請求できない(412条の2第1項)。契約の成立時から不能でも、損害賠償の請求は妨げられない(同条2項)。",
    "違約金と代位。違約金は、賠償額の予定と推定する(420条3項)。不能と同じ原因で代償の利益を得たときは、債権者は、損害の限度でその移転を請求できる(422条の2)。",
  ],
  choices: [
    {
      segments: [
        "違約金は、賠償額の予定と推定する。",
      ],
      correct: true,
      reasons: [
        { text: "違約金は、賠償額の予定と推定されるから", correct: true },
        { text: "違約金は、常に罰金として扱われるから", correct: false },
        { text: "違約金を定めると、賠償は請求できないから", correct: false },
      ],
      explanation:
        "その通り(420条3項)。",
    },
    {
      segments: [
        "債務の履行が不能となったのと同一の原因により、債務者が目的物の代償である利益を取得したときは、債権者は、受けた損害の額の限度で、その利益の償還を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "代償は、損害の限度で請求できるから", correct: true },
        { text: "代償は、全額を債務者が取得するから", correct: false },
        { text: "不能の場合、債権者は何も請求できないから", correct: false },
      ],
      explanation:
        "その通り(422条の2)。",
    },
    {
      segments: [
        "債権者が、損害賠償として、債権の目的である物の価額の全部の支払を受けたときは、債務者は、その物について当然に債権者に代位する。",
      ],
      correct: true,
      reasons: [
        { text: "全額賠償した債務者は、当然に代位するから", correct: true },
        { text: "代位には、債権者の同意が必要だから", correct: false },
        { text: "賠償しても、物の権利は債権者に残るから", correct: false },
      ],
      explanation:
        "その通り(422条)。",
    },
    {
      segments: [
        "契約に基づく債務の履行がその契約の成立の時に不能であった場合には、",
        "債権者は、債務の不履行による損害の賠償を請求することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "原始的に不能でも、賠償は請求できるから", correct: true },
        { text: "成立時に不能な契約は、常に無効だから", correct: false },
        { text: "不能の場合は、解除しかできないから", correct: false },
      ],
      explanation:
        "誤り。請求は妨げられません(412条の2第2項)。",
    },
  ],
};
