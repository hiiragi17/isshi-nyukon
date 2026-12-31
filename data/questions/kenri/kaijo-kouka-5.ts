import type { Question } from "@/types";

/** q584 催告解除と債権者の帰責事由(民法541条・543条・546条)。Issue #1196 */
export const kaijoKouka5: Question = {
  id: "q584",
  topicId: "q328",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q584 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "催告解除と債権者の帰責事由",
  law: "民法541条・543条・546条",
  scenario:
    "債務不履行による契約の解除に関して、次の記述を判定せよ。",
  lesson: [
    "催告解除。相当の期間を定めて催告し、期間内に履行がなければ解除できる。ただし、期間を経過した時の不履行が軽微であれば解除できない(541条)。",
    "債権者の帰責。不履行が債権者の責めによるときは、債権者は解除できない(543条)。解除の原状回復には同時履行の抗弁の規定が準用される(546条)。",
  ],
  choices: [
    {
      segments: [
        "当事者の一方が債務を履行しない場合、相手方は、相当の期間を定めて催告し、その期間内に履行がないときは、原則として契約の解除をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "催告して期間内に履行がなければ解除できるから", correct: true },
        { text: "催告なしで常に解除できるから", correct: false },
        { text: "裁判がないと解除できないから", correct: false },
      ],
      explanation:
        "その通り(541条)。",
    },
    {
      segments: [
        "催告の期間を経過した時の債務の不履行が、契約及び取引上の社会通念に照らして軽微であるときでも、",
        "相手方は、契約の解除をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "軽微な不履行では解除できないから", correct: true },
        { text: "催告すれば常に解除できるから", correct: false },
        { text: "軽微かどうかは関係ないから", correct: false },
      ],
      explanation:
        "誤り。軽微なときは解除できません(541条ただし書)。",
    },
    {
      segments: [
        "債務の不履行が債権者の責めに帰すべき事由によるものであるときでも、債権者は、",
        "催告をして契約の解除をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "債権者に帰責事由があるときは解除できないから", correct: true },
        { text: "催告すれば解除できるから", correct: false },
        { text: "債務者の承諾があれば解除できるから", correct: false },
      ],
      explanation:
        "誤り。債権者の帰責事由による不履行では解除できません(543条)。",
    },
    {
      segments: [
        "債務者に帰責事由がない不履行の場合、相手方は、",
        "催告をしても、契約を解除することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "解除には債務者の帰責事由はいらないから", correct: true },
        { text: "帰責事由がないと解除できないから", correct: false },
        { text: "解除は損害賠償が認められる場合だけだから", correct: false },
      ],
      explanation:
        "誤り。541条の解除に債務者の帰責事由は要件ではありません(541条・543条)。",
    },
  ],
};
