import type { Question } from "@/types";

/** q848 贈与税(租税特別措置法70条の2)。Issue #1516 */
export const zoyozei8: Question = {
  id: "q848",
  topicId: "q77",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q848 参照",
  },
  lawVersion: {
    revisionId: "332AC0000000026_20260401_508AC0000000012",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "贈与税",
  law: "租税特別措置法70条の2",
  scenario:
    "令和8年中に住宅取得等資金の贈与を受けた場合の贈与税の非課税の特例に関して判定せよ。",
  lesson: [
    "直系尊属からの贈与で、受贈者は贈与の年の1月1日で18歳以上、合計所得金額2,000万円以下(床面積が小さい場合は1,000万円以下)。翌年3月15日までに資金を充てる(70条の2)。",
  ],
  choices: [
    {
      segments: [
        "この特例の適用を受ける受贈者は、贈与を受けた日の属する年の1月1日において18歳以上でなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "受贈者は1月1日で18歳以上が要件だから", correct: true },
        { text: "受贈者は20歳以上が要件だから", correct: false },
        { text: "受贈者に年齢の要件はないから", correct: false },
      ],
      explanation:
        "受贈者は、贈与の年の1月1日で18歳以上です。根拠: 70条の2第2項1号",
    },
    {
      segments: [
        "この特例は、受贈者の贈与を受けた年分の合計所得金額が、",
        "3,000万円以下であれば、適用を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "所得の上限は2,000万円だから", correct: true },
        { text: "所得の上限は5,000万円だから", correct: false },
        { text: "この特例に所得の要件はないから", correct: false },
      ],
      explanation:
        "合計所得金額は2,000万円以下が要件です。根拠: 70条の2第2項1号",
    },
    {
      segments: [
        "受贈者が、養子縁組をしていない配偶者の父母から住宅取得等資金の贈与を受けた場合も、",
        "この特例の適用を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "対象は直系尊属からの贈与だから", correct: true },
        { text: "配偶者の父母なら半額まで適用されるから", correct: false },
        { text: "同居していれば適用されるから", correct: false },
      ],
      explanation:
        "対象は、自分の父母や祖父母などの直系尊属からの贈与です。根拠: 70条の2第1項",
    },
    {
      segments: [
        "この特例の適用を受けるには、贈与を受けた住宅取得等資金の全額を、",
        "贈与の年の翌年12月31日までに住宅の新築や取得の対価に充てればよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "期限は贈与の年の翌年3月15日だから", correct: true },
        { text: "期限は贈与の年の年末だから", correct: false },
        { text: "資金を充てる期限はないから", correct: false },
      ],
      explanation:
        "翌年3月15日までに、全額を新築や取得に充てます。根拠: 70条の2第1項1号",
    },
  ],
};
