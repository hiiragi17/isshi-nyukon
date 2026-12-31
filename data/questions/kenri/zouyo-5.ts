import type { Question } from "@/types";

/** q709 贈与(書面によらない贈与の解除・負担付贈与・死因贈与・定期贈与)(民法549条・551条〜553条)。Issue #1302 */
export const zouyo5: Question = {
  id: "q709",
  topicId: "q144",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q709 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "贈与(書面によらない贈与の解除・負担付贈与・死因贈与・定期贈与)",
  law: "民法549条・551条〜553条",
  scenario:
    "贈与に関して判定せよ。",
  lesson: [
    "贈与は、無償で財産を与える意思表示と、受諾で成立する(549条)。書面は成立の要件ではない。",
    "負担付贈与には、性質に反しない限り、双務契約の規定が準用される(553条)。",
  ],
  choices: [
    {
      segments: [
        "贈与契約は、書面によらなくても、相手方が受諾すれば効力を生ずる。",
      ],
      correct: true,
      reasons: [
        { text: "贈与は当事者の合意で成立するから", correct: true },
        { text: "書面がなければ効力がないから", correct: false },
        { text: "引渡しがなければ効力がないから", correct: false },
      ],
      explanation:
        "贈与は、書面がなくても合意で成立します。根拠: 549条",
    },
    {
      segments: [
        "定期の給付を目的とする贈与は、",
        "贈与者が死亡しても、受贈者が生存していれば効力を失わない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "贈与者の死亡でも効力を失うから", correct: true },
        { text: "受贈者の死亡だけで失うから", correct: false },
        { text: "相続人が引き継ぐから", correct: false },
      ],
      explanation:
        "定期贈与は、贈与者や受贈者の死亡で終わります。根拠: 552条",
    },
    {
      segments: [
        "負担付贈与の贈与者は、負担の限度においても、",
        "担保の責任を負わない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "負担の限度で売主と同じ担保責任を負うから", correct: true },
        { text: "全額について担保責任を負うから", correct: false },
        { text: "担保責任は特約がある場合だけ負うから", correct: false },
      ],
      explanation:
        "負担の限度では、売主と同じ責任を負います。根拠: 551条2項",
    },
    {
      segments: [
        "負担付贈与には、",
        "同時履行の抗弁権に関する533条の規定は準用されることがない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "双務契約の規定は性質に反しない限り準用されるから", correct: true },
        { text: "贈与は片務契約なので準用されないから", correct: false },
        { text: "負担付贈与は売買として扱うから", correct: false },
      ],
      explanation:
        "負担付贈与には、双務契約の規定が準用されます。根拠: 553条",
    },
  ],
};
