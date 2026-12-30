import type { Question } from "@/types";

/** q422 表見代理・復代理(民法104条〜106条・112条)。Issue #848 */
export const hyokenDairi3: Question = {
  id: "q422",
  topicId: "q63",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q422 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "表見代理・復代理",
  law: "民法104条〜106条・112条",
  scenario:
    "代理に関する次の記述を判定せよ。",
  lesson: [
    "復代理。委任による代理人は、本人の許諾かやむを得ない事由がなければ選任できない。法定代理人は、自己の責任で選任できる。復代理人は、本人を代表する(104条〜106条)。",
    "代理権の消滅後。消滅の事実を知らない第三者との間で、元の代理権の範囲内の行為がされたときは、本人が責任を負う。ただし、第三者に過失があるときは負わない(112条1項)。",
  ],
  choices: [
    {
      segments: [
        "委任による代理人は、本人の許諾を得たとき、又はやむを得ない事由があるときでなければ、復代理人を選任することができない。",
      ],
      correct: true,
      reasons: [
        { text: "任意代理人の復任には、許諾かやむを得ない事由が必要だから", correct: true },
        { text: "任意代理人は、いつでも自由に選任できるから", correct: false },
        { text: "復代理人の選任は、どんな場合も許されないから", correct: false },
      ],
      explanation:
        "その通り(104条)。",
    },
    {
      segments: [
        "法定代理人は、自己の責任で復代理人を選任することができる。",
      ],
      correct: true,
      reasons: [
        { text: "法定代理人には、復任の自由があるから", correct: true },
        { text: "法定代理人も、本人の許諾が必要だから", correct: false },
        { text: "法定代理人は、裁判所の許可が常に必要だから", correct: false },
      ],
      explanation:
        "その通り(105条)。",
    },
    {
      segments: [
        "復代理人は、その権限内の行為について、本人を代表する。",
      ],
      correct: true,
      reasons: [
        { text: "復代理人は、本人の代理人だから", correct: true },
        { text: "復代理人は、代理人の代理人にすぎず本人に効果が及ばないから", correct: false },
        { text: "復代理人は、代理人を代表するから", correct: false },
      ],
      explanation:
        "その通り(106条1項)。",
    },
    {
      segments: [
        "代理権が消滅した後に、元の代理人がその代理権の範囲内の行為をした場合、本人は、",
        "相手方が過失により消滅を知らなかったときでも、責任を負う。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相手方に過失があるときは、本人は責任を負わないから", correct: true },
        { text: "代理権の消滅後は、常に本人は責任を負わないから", correct: false },
        { text: "相手方が善意なら、過失は問われないから", correct: false },
      ],
      explanation:
        "誤り。過失があれば負いません(112条1項ただし書)。",
    },
  ],
};
