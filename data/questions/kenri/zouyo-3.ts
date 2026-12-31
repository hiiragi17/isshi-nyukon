import type { Question } from "@/types";

/** q550 贈与の成立と解除(死因贈与・負担付贈与)(民法550条・553条・554条)。Issue #1196 */
export const zouyo3: Question = {
  id: "q550",
  topicId: "q144",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q550 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "贈与の成立と解除(死因贈与・負担付贈与)",
  law: "民法550条・553条・554条",
  scenario:
    "AがBに甲建物を贈与する契約に関して、次の記述を判定せよ。",
  lesson: [
    "死因贈与と負担付贈与。死因贈与には、性質に反しない限り遺贈の規定を準用する(554条)。負担付贈与には、性質に反しない限り双務契約の規定を準用する(553条)。",
    "解除。書面によらない贈与は各当事者が解除できるが、履行の終わった部分は解除できない(550条)。",
  ],
  choices: [
    {
      segments: [
        "AB間の贈与が負担付贈与である場合でも、",
        "双務契約に関する規定は準用されない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "性質に反しない限り準用されるから", correct: true },
        { text: "負担付贈与は、売買とみなされるから", correct: false },
        { text: "贈与は、常に片務契約の規定だけによるから", correct: false },
      ],
      explanation:
        "誤り。負担付贈与には、性質に反しない限り、双務契約の規定が準用されます(553条)。",
    },
    {
      segments: [
        "Aの死亡によって効力を生ずる贈与には、その性質に反しない限り、遺贈に関する規定が準用される。",
      ],
      correct: true,
      reasons: [
        { text: "死因贈与には遺贈の規定を準用するから", correct: true },
        { text: "死因贈与には、常に遺言の方式が必要だから", correct: false },
        { text: "死因贈与は、無効だから", correct: false },
      ],
      explanation:
        "その通り(554条)。",
    },
    {
      segments: [
        "AB間の贈与が書面による場合でも、甲建物の引渡しと登記の前であれば、",
        "各当事者は、自由にその贈与を解除することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "自由に解除できるのは、書面によらない贈与だから", correct: true },
        { text: "贈与は、常に解除できないから", correct: false },
        { text: "解除できるのは、受贈者だけだから", correct: false },
      ],
      explanation:
        "誤り。550条の解除は、書面によらない贈与の場合です。",
    },
    {
      segments: [
        "AB間の贈与が書面によらない場合、",
        "履行の終わった部分についても、Aは解除をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "履行の終わった部分は、解除できないから", correct: true },
        { text: "書面によらない贈与は、解除できないから", correct: false },
        { text: "解除には、裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "誤り。履行の終わった部分は、解除できません(550条ただし書)。",
    },
  ],
};
