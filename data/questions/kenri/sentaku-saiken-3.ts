import type { Question } from "@/types";

/** q552 選択債権(選択権の帰属と移転)(民法406条〜409条)。Issue #1196 */
export const sentakuSaiken3: Question = {
  id: "q552",
  topicId: "q344",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q552 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "選択債権(選択権の帰属と移転)",
  law: "民法406条〜409条",
  scenario:
    "数個の給付の中から選択によって定まる債権に関して、次の記述を判定せよ。",
  lesson: [
    "選択権。別段の定めがなければ債務者にある(406条)。相手方への意思表示で行使し、相手方の承諾がなければ撤回できない(407条)。",
    "移転。弁済期にあり、相手方が相当の期間を定めて催告しても期間内に選択しないときは、相手方に移る(408条)。第三者が選択できないか、する意思がないときは債務者に移る(409条2項)。",
  ],
  choices: [
    {
      segments: [
        "選択債権の選択権は、別段の定めがなければ、債務者に属する。",
      ],
      correct: true,
      reasons: [
        { text: "別段の定めがなければ債務者だから", correct: true },
        { text: "別段の定めがなければ債権者だから", correct: false },
        { text: "当事者が共同で持つから", correct: false },
      ],
      explanation:
        "その通り(406条)。",
    },
    {
      segments: [
        "選択権を有する者が相手方に対して選択の意思表示をした後でも、",
        "相手方の承諾がなくても、いつでも撤回することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "撤回には、相手方の承諾が必要だから", correct: true },
        { text: "撤回は、どんな場合もできないから", correct: false },
        { text: "撤回には、裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "誤り。相手方の承諾を得なければ撤回できません(407条2項)。",
    },
    {
      segments: [
        "債権が弁済期にあり、相手方が相当の期間を定めて催告しても選択権を有する者がその期間内に選択をしないときは、",
        "選択権は消滅し、給付は裁判所が定める。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "選択権は、相手方に移転するから", correct: true },
        { text: "選択権は、第三者に移転するから", correct: false },
        { text: "債権そのものが消滅するから", correct: false },
      ],
      explanation:
        "誤り。選択権は相手方に移転します(408条)。",
    },
    {
      segments: [
        "第三者が選択をすべき場合に、その第三者が選択をすることができないときは、",
        "選択権は、債権者に移転する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "選択権は、債務者に移転するから", correct: true },
        { text: "選択権は、裁判所に移るから", correct: false },
        { text: "債権は、消滅するから", correct: false },
      ],
      explanation:
        "誤り。選択権は債務者に移転します(409条2項)。",
    },
  ],
};
