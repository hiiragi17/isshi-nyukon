import type { Question } from "@/types";

/** q700 適用の除外と特例(宅建業法35条6項・77条・78条)。Issue #1302 */
export const tekiyouJogai5: Question = {
  id: "q700",
  topicId: "q296",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q700 参照",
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
  law: "宅建業法35条6項・77条・78条",
  scenario:
    "宅建業法の適用の除外や特例に関して判定せよ。",
  lesson: [
    "相手が宅建業者なら、重要事項の説明は書面の交付だけでよい(35条6項)。",
    "信託会社には免許の規定(3条〜7条・12条など)や66条・67条1項の取消しは適用されないが、ほかは免許を受けた業者とみなして適用する(77条1項・2項)。",
  ],
  choices: [
    {
      segments: [
        "宅建業者が相手方である場合、重要事項を記載した書面の交付は必要だが、宅建士による説明は省略できる。",
      ],
      correct: true,
      reasons: [
        { text: "相手が業者のときは、説明をせず交付すればよいから", correct: true },
        { text: "書面の交付も省略できるから", correct: false },
        { text: "説明も交付も省略できないから", correct: false },
      ],
      explanation:
        "業者が相手なら、書面の交付だけで足ります。根拠: 35条6項",
    },
    {
      segments: [
        "信託会社が宅地建物取引業を営む場合、",
        "66条の免許の取消しの規定が適用される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "信託会社には66条の規定が適用されないから", correct: true },
        { text: "信託会社も免許を受けるから取り消せるから", correct: false },
        { text: "すべての監督規定が適用されないから", correct: false },
      ],
      explanation:
        "信託会社には、66条の免許取消しは適用されません。根拠: 77条1項",
    },
    {
      segments: [
        "信託会社が宅地建物取引業を営む場合、",
        "営業保証金を供託する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "除外される規定のほかは適用されるので、営業保証金の供託も必要だから", correct: true },
        { text: "信託会社は営業保証金の規定も適用されないから", correct: false },
        { text: "国に届け出れば供託は不要だから", correct: false },
      ],
      explanation:
        "信託会社も、営業保証金の供託は必要です。根拠: 25条・77条2項",
    },
    {
      segments: [
        "信託会社が宅地建物取引業を営む場合には、",
        "専任の宅建士の設置に関する規定は適用されない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "専任の宅建士の設置の規定は除外されていないから", correct: true },
        { text: "信託会社は宅建士を置かなくてよいから", correct: false },
        { text: "免許を受けないので設置義務がないから", correct: false },
      ],
      explanation:
        "信託会社にも、専任の宅建士の設置義務があります。根拠: 31条の3・77条2項",
    },
  ],
};
