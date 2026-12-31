import type { Question } from "@/types";

/** q492 債務不履行の損害賠償(方法と予定)(民法415条・417条・420条・421条)。Issue #1096 */
export const songaiBaishou3: Question = {
  id: "q492",
  topicId: "q332",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q492 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "債務不履行の損害賠償(方法と予定)",
  law: "民法415条・417条・420条・421条",
  scenario:
    "Aが債務者Bに対して債務不履行による損害賠償を請求する場合などについて、次の記述を判定せよ。",
  lesson: [
    "方法と予定。別段の意思表示がなければ、損害賠償は金銭で額を定める(417条)。当事者は賠償額を予定でき(420条1項)、金銭でないものを充てる予定にも準用する(421条)。",
    "代わる賠償。損害賠償を請求できる場合に、債務の履行が不能であるときは、解除をしなくても、履行に代わる損害賠償を請求できる(415条2項1号)。",
  ],
  choices: [
    {
      segments: [
        "損害賠償は、別段の意思表示がないときは、金銭をもってその額を定める。",
      ],
      correct: true,
      reasons: [
        { text: "金銭による賠償が、原則だから", correct: true },
        { text: "原状回復が、常に原則だから", correct: false },
        { text: "賠償の方法は、裁判所が自由に決めるから", correct: false },
      ],
      explanation:
        "その通り(417条)。",
    },
    {
      segments: [
        "AとBは、債務の不履行について、",
        "あらかじめ損害賠償の額を予定することは一切できない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "当事者は、賠償額を予定できるから", correct: true },
        { text: "賠償額は、裁判でしか定められないから", correct: false },
        { text: "予定は、書面の公正証書がなければ無効だから", correct: false },
      ],
      explanation:
        "誤り。予定できます(420条1項)。",
    },
    {
      segments: [
        "当事者が金銭でないものを損害の賠償に充てる旨を予定した場合には、",
        "賠償額の予定に関する規定は準用されない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "金銭でないものの予定にも、準用されるから", correct: true },
        { text: "金銭以外の賠償は、法律上認められないから", correct: false },
        { text: "金銭でない予定は、常に無効だから", correct: false },
      ],
      explanation:
        "誤り。準用されます(421条)。",
    },
    {
      segments: [
        "Bの債務の履行が不能であるときでも、Aは、",
        "契約を解除しなければ、履行に代わる損害賠償を請求することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "損害賠償を請求できる場合の履行不能なら、解除は不要だから", correct: true },
        { text: "履行不能の場合は、損害賠償が認められないから", correct: false },
        { text: "解除をすると、損害賠償は請求できなくなるから", correct: false },
      ],
      explanation:
        "誤り。解除は不要です(415条2項1号)。",
    },
  ],
};
