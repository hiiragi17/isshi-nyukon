import type { Question } from "@/types";

/** q803 適用の除外と特例(宅建業法77条・78条)。Issue #1408 */
export const tekiyouJogai6: Question = {
  id: "q803",
  topicId: "q296",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q803 参照",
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
  law: "宅建業法77条・78条",
  scenario:
    "宅地建物取引業法の適用除外と特例に関して判定せよ。",
  lesson: [
    "信託会社(政令で定めるものを除く)には免許の規定などを適用せず、大臣免許の業者とみなしてその他の規定を適用する(77条1項・2項)。国と地方公共団体には適用しない(78条1項)。業者間の取引には、自己の所有に属しない物件の売買の制限や37条の2〜43条を適用しない(78条2項)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業を営む信託会社には、免許に関する規定を除き、国土交通大臣の免許を受けた業者とみなして宅建業法が適用される。",
      ],
      correct: true,
      reasons: [
        { text: "信託会社は大臣免許の業者とみなされるから", correct: true },
        { text: "知事免許の業者とみなされるから", correct: false },
        { text: "宅建業法は一切適用されないから", correct: false },
      ],
      explanation:
        "信託会社は、大臣免許の業者とみなされます。根拠: 77条2項",
    },
    {
      segments: [
        "信託会社が宅地建物取引業を営む場合、",
        "重要事項の説明に関する規定は適用されない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "免許などを除く規定は信託会社にも適用されるから", correct: true },
        { text: "信託会社は重要事項の説明を届出で代えられるから", correct: false },
        { text: "説明義務は個人業者に限るから", correct: false },
      ],
      explanation:
        "信託会社にも、重要事項の説明の義務があります。根拠: 77条1項・2項",
    },
    {
      segments: [
        "宅地建物取引業者相互間の取引には、クーリング・オフの規定は適用されない。",
      ],
      correct: true,
      reasons: [
        { text: "37条の2は業者間取引に適用されないから", correct: true },
        { text: "業者間でも8日間は解除できるから", correct: false },
        { text: "書面で合意した場合に限り除かれるから", correct: false },
      ],
      explanation:
        "業者どうしの取引には、クーリング・オフはありません。根拠: 78条2項",
    },
    {
      segments: [
        "宅地建物取引業法の規定は、地方公共団体には適用されない。",
      ],
      correct: true,
      reasons: [
        { text: "国と地方公共団体は適用除外だから", correct: true },
        { text: "市町村には適用されるから", correct: false },
        { text: "都道府県に限って除かれるから", correct: false },
      ],
      explanation:
        "国と地方公共団体には、宅建業法を適用しません。根拠: 78条1項",
    },
  ],
};
