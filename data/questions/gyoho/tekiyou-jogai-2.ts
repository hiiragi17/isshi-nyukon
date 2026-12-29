import type { Question } from "@/types";

/** q391 適用の除外と特例(宅地建物取引業法77条・78条・83条)。Issue #848 */
export const tekiyouJogai2: Question = {
  id: "q391",
  topicId: "q296",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「q390〜q394をtrueにして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q391 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "適用の除外と特例",
  law: "宅地建物取引業法77条・78条・83条",
  scenario:
    "宅地建物取引業法の適用の除外や特例について、次の記述を判定せよ。なお、信託会社は信託業法3条又は53条1項の免許を受けた会社で、政令で定めるものを除く。",
  lesson: [
    "適用の除外。宅建業法は、国と地方公共団体には適用されない(78条1項)。33条の2と37条の2から43条までは、宅建業者どうしの取引には適用されない(78条2項)。",
    "信託会社。免許の規定などは適用されず、ほかの規定は大臣免許の業者とみなして適用される(77条1項・2項)。営むときは国土交通大臣に届け出る(77条3項)。届出をしないと50万円以下の罰金(83条1項1号)。",
  ],
  choices: [
    {
      segments: [
        "国が、宅地の分譲を業として行う場合、宅地建物取引業の免許を受ける必要はない。",
      ],
      correct: true,
      reasons: [
        { text: "宅建業法の規定は、国には適用されないから", correct: true },
        { text: "国は、国土交通大臣の免許を受けたとみなされるから", correct: false },
        { text: "国は、知事に届け出れば免許が不要になるから", correct: false },
      ],
      explanation:
        "その通り。国には適用されません(78条1項)。",
    },
    {
      segments: [
        "信託会社が、宅地建物取引業を営もうとするときは、",
        "国土交通大臣の免許を受けなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "信託会社は免許がいらず、届出をすればよいから", correct: true },
        { text: "信託会社は、知事の免許を受けることになるから", correct: false },
        { text: "信託会社は、手続なしで宅建業を営めるから", correct: false },
      ],
      explanation:
        "誤り。免許ではなく大臣への届出です(77条1項・3項)。",
    },
    {
      segments: [
        "信託会社が、宅地建物取引業を営むための国土交通大臣への届出をしなかった場合でも、",
        "罰則が科されることはない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "届出をしないと、50万円以下の罰金の対象だから", correct: true },
        { text: "届出は任意の手続だから", correct: false },
        { text: "信託会社には、罰則の規定が適用されないから", correct: false },
      ],
      explanation:
        "誤り。50万円以下の罰金の対象です(83条1項1号)。",
    },
    {
      segments: [
        "宅地建物取引業者どうしの取引では、",
        "37条の書面を交付する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "業者間の適用除外に、37条の書面は含まれないから", correct: true },
        { text: "業者どうしの取引には、宅建業法が全く適用されないから", correct: false },
        { text: "37条の書面は、買主が希望した場合だけ交付するから", correct: false },
      ],
      explanation:
        "誤り。業者間でも交付が必要です(78条2項)。",
    },
  ],
};
