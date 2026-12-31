import type { Question } from "@/types";

/** q636 宅建業の意味・免許の要否(宅建業法2条・3条・77条)。Issue #1302 */
export const menkyoYohi5: Question = {
  id: "q636",
  topicId: "q65",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q636 参照",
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
  law: "宅建業法2条・3条・77条",
  scenario:
    "宅地建物取引業の免許の要否に関して、次の記述を判定せよ。",
  lesson: [
    "定義。宅建業は、宅地建物の売買・交換、または売買・交換・貸借の代理や媒介を業として行うこと(2条2号)。自ら貸借する行為は含まれない。",
    "適用除外。国と地方公共団体には適用されない(78条1項)。信託業法3条か53条1項の免許を受けた信託会社(政令で定めるものを除く)は免許の規定が適用されず、国土交通大臣に届け出る(77条1項・3項)。",
  ],
  choices: [
    {
      segments: [
        "自己の所有するアパートを、不特定多数の者に反復して賃貸する行為は、宅建業に当たらない。",
      ],
      correct: true,
      reasons: [
        { text: "自ら貸借は定義に含まれないから", correct: true },
        { text: "賃貸は常に宅建業だから", correct: false },
        { text: "反復すれば宅建業だから", correct: false },
      ],
      explanation:
        "自分が貸主になる行為は、宅建業ではありません。根拠: 2条2号",
    },
    {
      segments: [
        "建物の貸借の媒介を業として行う場合、",
        "宅地建物取引業には当たらないので、免許は不要である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "貸借の媒介は宅建業に当たるから", correct: true },
        { text: "貸借はすべて対象外だから", correct: false },
        { text: "媒介は届出で足りるから", correct: false },
      ],
      explanation:
        "他人の貸借の媒介は、宅建業です。根拠: 2条2号",
    },
    {
      segments: [
        "他人の所有する宅地の交換の代理を業として行う場合、",
        "交換の代理は宅建業に当たらないので、免許は不要である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "交換の代理は宅建業に当たるから", correct: true },
        { text: "交換は対象外だから", correct: false },
        { text: "代理は本人の行為だから", correct: false },
      ],
      explanation:
        "交換の代理も、宅建業の行為です。根拠: 2条2号",
    },
    {
      segments: [
        "地方公共団体が宅地の分譲を業として行う場合、",
        "宅地建物取引業の免許を受けなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "地方公共団体には法が適用されないから", correct: true },
        { text: "分譲は届出が必要だから", correct: false },
        { text: "営業保証金が必要だから", correct: false },
      ],
      explanation:
        "国と地方公共団体には、宅建業法が適用されません。根拠: 78条1項",
    },
  ],
};
