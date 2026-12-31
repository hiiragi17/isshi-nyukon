import type { Question } from "@/types";

/** q564 不可分債権と更改・免除(民法429条・431条・433条・435条の2)。Issue #1196 */
export const bunkatsuFukabun4: Question = {
  id: "q564",
  topicId: "q339",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q564 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "不可分債権と更改・免除",
  law: "民法429条・431条・433条・435条の2",
  scenario:
    "債権者や債務者が数人いる場合に関して、次の記述を判定せよ。",
  lesson: [
    "連帯債権の更改・免除。権利を失わなければ分与されるはずの利益の部分は、他の連帯債権者は請求できない(433条)。",
    "不可分債権の更改・免除。他の不可分債権者は全部の履行を請求でき、分与されるはずの利益は債務者に返す(429条)。可分債権・可分債務になると分割される(431条)。432条から435条までの場合を除き、連帯債権者の一人について生じた事由は、他の一人と債務者が別段の意思を表示すれば、その意思に従う(435条の2)。",
  ],
  choices: [
    {
      segments: [
        "連帯債権者の1人Aと債務者Dとの間に免除があった場合、他の連帯債権者は、Aが権利を失わなければ分与されるはずの利益の部分については、履行を請求することができない。",
      ],
      correct: true,
      reasons: [
        { text: "連帯債権の免除は、その部分に効力が及ぶから", correct: true },
        { text: "連帯債権の免除は、他の債権者に影響しないから", correct: false },
        { text: "免除があれば、債権の全部が消滅するから", correct: false },
      ],
      explanation:
        "その通り(433条)。",
    },
    {
      segments: [
        "不可分債権者の1人Aと債務者Dとの間に更改があったときは、",
        "他の不可分債権者は、債務の全部の履行を請求することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "全部の履行を請求できるから", correct: true },
        { text: "更改は、すべての債権を消滅させるから", correct: false },
        { text: "不可分債権は、更改できないから", correct: false },
      ],
      explanation:
        "誤り。全部の履行を請求できます(429条)。分与されるはずの利益は債務者に償還します。",
    },
    {
      segments: [
        "不可分債務が可分債務となったときは、各債務者は、その負担部分についてのみ履行の責任を負う。",
      ],
      correct: true,
      reasons: [
        { text: "可分になれば負担部分に限られるから", correct: true },
        { text: "可分になっても全部の責任を負うから", correct: false },
        { text: "債務が消滅するから", correct: false },
      ],
      explanation:
        "その通り(431条)。",
    },
    {
      segments: [
        "432条から435条までに規定する場合を除き、連帯債権者の1人Aについて生じた事由でも、他の連帯債権者Bと債務者Dが別段の意思を表示していたときは、Bに対する効力はその意思に従う。",
      ],
      correct: true,
      reasons: [
        { text: "別段の意思表示があれば従うから", correct: true },
        { text: "相対効は、特約で変えられないから", correct: false },
        { text: "別段の意思表示には、全員の合意が必要だから", correct: false },
      ],
      explanation:
        "その通り(435条の2ただし書)。",
    },
  ],
};
