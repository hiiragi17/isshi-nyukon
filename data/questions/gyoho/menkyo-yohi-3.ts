import type { Question } from "@/types";

/** q418 宅建業の意味・免許の要否(宅建業法2条・77条・78条)。Issue #848 */
export const menkyoYohi3: Question = {
  id: "q418",
  topicId: "q65",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の５問は確認してtrueにしてまたレビューを通してからマージ」(別セッションから中継)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q418 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "宅建業の意味・免許の要否",
  law: "宅建業法2条・77条・78条",
  scenario:
    "宅地建物取引業の免許に関する次の記述を判定せよ。",
  lesson: [
    "宅建業。宅地建物の売買・交換、又は売買・交換・貸借の代理・媒介を業として行うこと(2条2号)。自ら貸借するのは含まれない。",
    "適用の除外。国と地方公共団体には適用しない(78条1項)。信託会社(政令で定めるものを除く)は免許は不要だが、国土交通大臣への届出が必要(77条)。",
  ],
  choices: [
    {
      segments: [
        "地方公共団体が、宅地の分譲を業として行う場合、宅建業の免許は必要ない。",
      ],
      correct: true,
      reasons: [
        { text: "国と地方公共団体には、宅建業法を適用しないから", correct: true },
        { text: "地方公共団体は、知事の免許を受ける必要があるから", correct: false },
        { text: "分譲は、宅建業に当たらないから", correct: false },
      ],
      explanation:
        "その通り(78条1項)。",
    },
    {
      segments: [
        "自ら所有する宅地を区画に分け、不特定多数の者に反復して売却する行為は、",
        "宅建業に該当しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "自ら売主となる売買を業として行うことは、宅建業に当たるから", correct: true },
        { text: "自分の土地なら、何度売っても免許は不要だから", correct: false },
        { text: "区画に分ければ、宅地に当たらないから", correct: false },
      ],
      explanation:
        "誤り。宅建業に当たります(2条2号)。",
    },
    {
      segments: [
        "他人の所有する建物について、貸借の代理を業として行う場合、",
        "宅建業の免許は必要ない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "貸借の代理を業として行うことは、宅建業に当たるから", correct: true },
        { text: "貸借は、どんな形でも宅建業に当たらないから", correct: false },
        { text: "代理は、媒介と違って免許が不要だから", correct: false },
      ],
      explanation:
        "誤り。免許が必要です(2条2号)。",
    },
    {
      segments: [
        "信託業法の免許を受けた信託会社(政令で定めるものを除く。)は、宅建業を営むに当たり、",
        "免許を受ける必要も、届出をする必要もない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "国土交通大臣への届出が必要だから", correct: true },
        { text: "知事の免許を受ける必要があるから", correct: false },
        { text: "国土交通大臣の免許を受ける必要があるから", correct: false },
      ],
      explanation:
        "誤り。届出が必要です(77条3項)。",
    },
  ],
};
