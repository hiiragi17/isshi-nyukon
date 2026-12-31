import type { Question } from "@/types";

/** q533 解除と錯誤取消し(第三者と効果)(民法95条・540条・546条)。Issue #1096 */
export const bukkenHendo4: Question = {
  id: "q533",
  topicId: "q21",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q533 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "解除と錯誤取消し(第三者と効果)",
  law: "民法95条・540条・546条",
  scenario:
    "AがBに甲土地を売った後の解除や取消しについて、次の記述を判定せよ。",
  lesson: [
    "解除の方法。解除は相手方への意思表示でする。撤回はできない(540条)。解除による原状回復には、同時履行の規定が準用される(546条)。",
    "錯誤と第三者。錯誤による取消しは、善意無過失の第三者に対抗できない(95条4項)。",
  ],
  choices: [
    {
      segments: [
        "契約の解除により当事者が互いに原状回復の義務を負う場合、これらの義務の履行には、同時履行の抗弁の規定が準用される。",
      ],
      correct: true,
      reasons: [
        { text: "原状回復にも、同時履行が準用されるから", correct: true },
        { text: "解除した側が、先に履行すべきだから", correct: false },
        { text: "解除された側が、先に履行すべきだから", correct: false },
      ],
      explanation:
        "その通り(546条)。",
    },
    {
      segments: [
        "解除権を有するAが、Bに対して解除の意思表示をしたときは、Aは、その意思表示を撤回することができない。",
      ],
      correct: true,
      reasons: [
        { text: "解除の意思表示は、撤回できないから", correct: true },
        { text: "相手方の承諾がなくても、撤回できるから", correct: false },
        { text: "いつでも撤回できるから", correct: false },
      ],
      explanation:
        "その通り(540条2項)。",
    },
    {
      segments: [
        "Aが要件を満たす錯誤を理由に意思表示を取り消した場合でも、その取消しは、善意でかつ過失がない第三者に対抗することができない。",
      ],
      correct: true,
      reasons: [
        { text: "善意無過失の第三者は保護されるから", correct: true },
        { text: "取消しは、すべての第三者に対抗できるから", correct: false },
        { text: "善意であれば、過失があっても対抗できないから", correct: false },
      ],
      explanation:
        "その通り(95条4項)。",
    },
    {
      segments: [
        "契約により解除権を有するAが解除をする場合は、",
        "裁判所に訴えを提起してしなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相手方への意思表示で足りるから", correct: true },
        { text: "解除は、裁判所の許可が要るから", correct: false },
        { text: "解除は、登記で行うから", correct: false },
      ],
      explanation:
        "誤り。解除は相手方に対する意思表示によってします(540条1項)。",
    },
  ],
};
