import type { Question } from "@/types";

/** q497 条件(効力の発生と未定の間)(民法127条・128条・131条)。Issue #1096 */
export const joukenKigen4: Question = {
  id: "q497",
  topicId: "q142",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q497 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "条件(効力の発生と未定の間)",
  law: "民法127条・128条・131条",
  scenario:
    "条件の付いた法律行為について、次の記述を判定せよ。",
  lesson: [
    "効力の発生。停止条件は成就した時から効力が生じ、解除条件は成就した時から効力を失う(127条1項・2項)。当事者がさかのぼらせる意思を表示すれば、それに従う(3項)。",
    "未定の間と不能の確定。成否が未定の間は、相手方の利益を害せない(128条)。不成就が確定していた場合、停止条件は無効、解除条件は無条件になる(131条2項)。",
  ],
  choices: [
    {
      segments: [
        "解除条件付法律行為は、解除条件が成就した時からその効力を失う。",
      ],
      correct: true,
      reasons: [
        { text: "解除条件が成就すると、その時から効力がなくなるから", correct: true },
        { text: "解除条件が成就すると、最初にさかのぼって必ず無効になるから", correct: false },
        { text: "解除条件は、成就しても効力に影響しないから", correct: false },
      ],
      explanation:
        "その通り(127条2項)。",
    },
    {
      segments: [
        "条件の成否が未定である間、各当事者は、条件が成就した場合に生ずべき相手方の利益を、",
        "自由に害することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "未定の間も、相手方の利益を害してはならないから", correct: true },
        { text: "条件が成就するまで、当事者には何の義務もないから", correct: false },
        { text: "害してよいのは、停止条件の場合だけだから", correct: false },
      ],
      explanation:
        "誤り。害することはできません(128条)。",
    },
    {
      segments: [
        "条件が成就しないことが法律行為の時に既に確定していた場合において、その条件が停止条件であるときは、",
        "その法律行為は無条件となる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "成就しないと決まった停止条件の行為は、無効だから", correct: true },
        { text: "条件は、初めから付いていないものとして扱うから", correct: false },
        { text: "当事者が知らないときは、常に有効だから", correct: false },
      ],
      explanation:
        "誤り。無効です(131条2項)。",
    },
    {
      segments: [
        "当事者が条件が成就した場合の効果を成就した時以前にさかのぼらせる意思を表示しても、",
        "その意思表示に効力はなく、常に成就した時から効力を生ずる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "さかのぼらせる意思を表示すれば、それに従うから", correct: true },
        { text: "条件の効果は、必ず契約の時にさかのぼるから", correct: false },
        { text: "さかのぼらせるには、裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "誤り。意思表示に従います(127条3項)。",
    },
  ],
};
