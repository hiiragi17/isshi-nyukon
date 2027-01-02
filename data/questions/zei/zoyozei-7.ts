import type { Question } from "@/types";

/** q808 贈与税(相続税法21条の6)。Issue #1408 */
export const zoyozei7: Question = {
  id: "q808",
  topicId: "q77",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q808 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000073_20260401_506AC0000000008",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "贈与税",
  law: "相続税法21条の6",
  scenario:
    "贈与税の配偶者控除に関して判定せよ。",
  lesson: [
    "婚姻期間20年以上の配偶者から、居住用不動産か取得資金の贈与を受け、翌年3月15日までに住んで住み続ける見込みなら、課税価格から最高2,000万円を控除する。同じ配偶者からは一度だけ。申告書と所定の書類が必要(21条の6)。",
  ],
  choices: [
    {
      segments: [
        "婚姻期間が20年以上の配偶者から居住用不動産の贈与を受けた場合、要件を満たせば、課税価格から最高2,000万円が控除される。",
      ],
      correct: true,
      reasons: [
        { text: "配偶者控除の限度は2,000万円だから", correct: true },
        { text: "限度は2,500万円だから", correct: false },
        { text: "限度は1,000万円だから", correct: false },
      ],
      explanation:
        "配偶者控除は、最高2,000万円です。根拠: 21条の6第1項",
    },
    {
      segments: [
        "以前にこの控除を受けた者が、同じ配偶者から再び居住用不動産の贈与を受けた場合、",
        "改めて最高2,000万円の控除を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "同じ配偶者からの贈与では一度しか受けられないから", correct: true },
        { text: "10年経てば再び受けられるから", correct: false },
        { text: "婚姻期間が40年を超えれば再び受けられるから", correct: false },
      ],
      explanation:
        "同じ配偶者からの控除は、一生に一度です。根拠: 21条の6第1項",
    },
    {
      segments: [
        "贈与を受けたのが居住用不動産そのものではなく、その取得資金である金銭の場合は、",
        "配偶者控除の対象とならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "居住用不動産の取得資金の贈与も対象だから", correct: true },
        { text: "金銭の贈与は半額だけが対象だから", correct: false },
        { text: "金銭の贈与は翌年中に取得すればよいから", correct: false },
      ],
      explanation:
        "住む不動産を買うためのお金の贈与も対象です。根拠: 21条の6第1項",
    },
    {
      segments: [
        "配偶者控除を適用した結果、贈与税額が0円となる場合は、",
        "申告書を提出しなくても、控除の適用を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "適用には申告書と書類の添付が必要だから", correct: true },
        { text: "適用は市町村への届出で足りるから", correct: false },
        { text: "税額0円なら自動で適用されるから", correct: false },
      ],
      explanation:
        "税額が0円でも、申告が必要です。根拠: 21条の6第2項",
    },
  ],
};
