import type { Question } from "@/types";

/** q611 贈与(書面によらない贈与の解除・負担付贈与・死因贈与)(民法550条・553条・554条)。Issue #1196 */
export const zouyo4: Question = {
  id: "q611",
  topicId: "q144",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q611 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "贈与(書面によらない贈与の解除・負担付贈与・死因贈与)",
  law: "民法550条・553条・554条",
  scenario:
    "AがBに建物を贈与する契約に関して、次の記述を判定せよ。",
  lesson: [
    "解除。書面によらない贈与は、各当事者が解除できる。ただし、履行の終わった部分は解除できない(550条)。",
    "特殊な贈与。負担付贈与は双務契約の規定を準用し(553条)、死因贈与は遺贈の規定を準用する(554条)。",
  ],
  choices: [
    {
      segments: [
        "AB間の贈与が書面によるときは、Aは、書面によらないことを理由として解除することはできない。",
      ],
      correct: true,
      reasons: [
        { text: "550条の解除は書面によらない贈与に限るから", correct: true },
        { text: "贈与はいつでも解除できるから", correct: false },
        { text: "受贈者の同意があれば可能だから", correct: false },
      ],
      explanation:
        "その通り(550条)。",
    },
    {
      segments: [
        "AB間の贈与が書面によらない場合、",
        "解除ができるのはAだけで、Bは解除をすることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "各当事者が解除できるから", correct: true },
        { text: "贈与者だけが解除できるから", correct: false },
        { text: "受贈者は拒絶しかできないから", correct: false },
      ],
      explanation:
        "誤り。書面によらない贈与は、各当事者が解除できます(550条)。",
    },
    {
      segments: [
        "BがAの借入金の一部を返済することを条件とする負担付贈与の場合、",
        "この契約には、双務契約に関する規定は一切準用されない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "負担付贈与には双務契約の規定が準用されるから", correct: true },
        { text: "贈与だから片務契約だから", correct: false },
        { text: "負担は対価でないから", correct: false },
      ],
      explanation:
        "誤り。性質に反しない限り、双務契約に関する規定が準用されます(553条)。",
    },
    {
      segments: [
        "Aの死亡によって効力が生じる贈与の場合、",
        "遺贈に関する規定はまったく準用されない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "性質に反しない限り遺贈の規定を準用するから", correct: true },
        { text: "死因贈与は遺言だから", correct: false },
        { text: "相続の規定だけを使うから", correct: false },
      ],
      explanation:
        "誤り。遺贈に関する規定を準用します(554条)。",
    },
  ],
};
