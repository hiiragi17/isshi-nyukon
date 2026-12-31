import type { Question } from "@/types";

/** q525 解除(催告の要否・一部解除・当事者多数)(民法541条・542条・544条・546条)。Issue #1096 */
export const kaijoKouka4: Question = {
  id: "q525",
  topicId: "q328",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q525 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "解除(催告の要否・一部解除・当事者多数)",
  law: "民法541条・542条・544条・546条",
  scenario:
    "契約の解除について、次の記述を判定せよ。",
  lesson: [
    "催告解除と一部解除。相当の期間を定めて催告し、履行がなければ解除できるが、期間経過時の不履行が軽微なら解除できない(541条)。一部が不能のときは、催告なしに一部を解除できる(542条2項)。",
    "当事者と同時履行。当事者が数人のときは、全員から又は全員に対して解除する(544条1項)。解除の原状回復には、同時履行の抗弁の規定を準用する(546条)。",
  ],
  choices: [
    {
      segments: [
        "当事者の一方が数人ある場合には、契約の解除は、その全員から又はその全員に対してのみ、することができる。",
      ],
      correct: true,
      reasons: [
        { text: "解除は、全員から又は全員に対してするから", correct: true },
        { text: "一人に対する解除で、全員に効力が及ぶから", correct: false },
        { text: "多数決で解除できるから", correct: false },
      ],
      explanation:
        "その通り(544条1項)。",
    },
    {
      segments: [
        "解除による原状回復の義務には、同時履行の抗弁に関する規定が準用される。",
      ],
      correct: true,
      reasons: [
        { text: "原状回復は、同時履行の関係だから", correct: true },
        { text: "売主が先に返還しなければならないから", correct: false },
        { text: "原状回復の義務は、順序を問わないから", correct: false },
      ],
      explanation:
        "その通り(546条)。",
    },
    {
      segments: [
        "債務の一部の履行が不能であるときは、債権者は、催告をすることなく、直ちに契約の一部の解除をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "一部不能は、一部の無催告解除ができるから", correct: true },
        { text: "一部不能では、催告しないと解除できないから", correct: false },
        { text: "一部の解除は、認められないから", correct: false },
      ],
      explanation:
        "その通り(542条2項1号)。",
    },
    {
      segments: [
        "催告の期間を経過した時の不履行が、契約及び取引上の社会通念に照らして軽微である場合でも、",
        "相手方は、契約の解除をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "軽微な不履行では、解除できないから", correct: true },
        { text: "軽微かどうかは、解除と関係がないから", correct: false },
        { text: "軽微な不履行は、債務不履行ではないから", correct: false },
      ],
      explanation:
        "誤り。解除できません(541条ただし書)。",
    },
  ],
};
