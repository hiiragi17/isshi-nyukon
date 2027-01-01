import type { Question } from "@/types";

/** q744 条件・期限(民法127条・129条・135条〜137条)。Issue #1408 */
export const joukenKigen6: Question = {
  id: "q744",
  topicId: "q142",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「続けてください」(2027-01-01。q730 以降の20問を続けるかの問いへの返事)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q744 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "条件・期限",
  law: "民法127条・129条・135条〜137条",
  scenario:
    "条件と期限に関して判定せよ。",
  lesson: [
    "停止条件は成就で効力が生じる(127条1項)。未定の間の権利も処分や相続ができる(129条)。期限は債務者の利益と推定する(136条)。",
  ],
  choices: [
    {
      segments: [
        "条件の成否が未定である間の当事者の権利義務は、一般の規定に従い、相続することができる。",
      ],
      correct: true,
      reasons: [
        { text: "未定の権利も相続や処分ができるから", correct: true },
        { text: "条件成就まで権利が存在しないから", correct: false },
        { text: "本人限りの権利だから", correct: false },
      ],
      explanation:
        "未定の間の権利も、処分・相続・保存・担保提供ができます。根拠: 129条",
    },
    {
      segments: [
        "法律行為に終期を付したときは、",
        "期限が到来しても、その法律行為の効力は消滅しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "終期が到来すると効力が消滅するから", correct: true },
        { text: "当事者が解除しないと消えないから", correct: false },
        { text: "終期は履行の請求を止めるだけだから", correct: false },
      ],
      explanation:
        "終期が来ると、法律行為の効力は消えます。根拠: 135条2項",
    },
    {
      segments: [
        "債務者が担保を滅失させた場合でも、",
        "債務者は、期限の利益を主張することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "担保を滅失させると期限の利益を失うから", correct: true },
        { text: "故意でなければ主張できるから", correct: false },
        { text: "代わりの担保がなくても主張できるから", correct: false },
      ],
      explanation:
        "担保を滅失・損傷・減少させると、期限の利益を主張できません。根拠: 137条2号",
    },
    {
      segments: [
        "条件が成就することが法律行為の時に既に確定していた場合でも、当事者がそれを知らない間は、",
        "129条は準用されず、当事者の権利義務を処分することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "確定を知らない間は128条と129条が準用されるから", correct: true },
        { text: "条件が確定していれば権利は動かせないから", correct: false },
        { text: "知るまでは法律行為が無効だから", correct: false },
      ],
      explanation:
        "既に確定していた成否を当事者が知らない間は、128条と129条が準用されます。根拠: 131条3項",
    },
  ],
};
