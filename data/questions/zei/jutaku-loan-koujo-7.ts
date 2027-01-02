import type { Question } from "@/types";

/** q829 住宅ローン控除(住宅借入金等特別控除)(租税特別措置法41条)。Issue #1408 */
export const jutakuLoanKoujo7: Question = {
  id: "q829",
  topicId: "q148",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「レビュー通ってるのならマージして次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q829 参照",
  },
  lawVersion: {
    revisionId: "332AC0000000026_20260401_508AC0000000012",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "住宅ローン控除(住宅借入金等特別控除)",
  law: "租税特別措置法41条",
  scenario:
    "所得税の住宅借入金等特別控除の対象と併用に関して判定せよ。",
  lesson: [
    "居住した年に居住用財産の3,000万円特別控除などを受ける場合や、前年・前々年に受けた場合は、住宅ローン控除を受けられない(41条21項)。建物の贈与による取得は対象外(1項)。",
  ],
  choices: [
    {
      segments: [
        "居住の用に供した年の前々年分の所得税で、居住用財産の譲渡所得の3,000万円特別控除の適用を受けている場合には、住宅借入金等特別控除を受けることはできない。",
      ],
      correct: true,
      reasons: [
        { text: "前年分・前々年分に適用を受けていると併用できないから", correct: true },
        { text: "前々年の適用は関係がないから", correct: false },
        { text: "同じ年の適用だけが問題だから", correct: false },
      ],
      explanation:
        "前年や前々年に3,000万円控除を受けていると、ローン控除は受けられません。根拠: 41条21項",
    },
    {
      segments: [
        "贈与により取得した新築の居住用家屋についても、",
        "住宅借入金等特別控除を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "贈与による取得は対象から除かれるから", correct: true },
        { text: "親からの贈与なら対象だから", correct: false },
        { text: "借入れがあれば対象だから", correct: false },
      ],
      explanation:
        "贈与でもらった家は、対象になりません。根拠: 41条1項",
    },
    {
      segments: [
        "敷地の取得のための借入金は、居住用家屋の新築とともにするものであっても、",
        "控除の対象となる借入金に含まれることはない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "政令で定めるものは敷地の借入金も含まれるから", correct: true },
        { text: "土地は常に対象外だから", correct: false },
        { text: "土地だけなら対象だから", correct: false },
      ],
      explanation:
        "家の取得と一緒の敷地の借入金も、一定のものは対象です。根拠: 41条1項1号",
    },
    {
      segments: [
        "生計を一にし、取得後も引き続き生計を一にする配偶者から既存住宅を取得した場合でも、",
        "住宅借入金等特別控除を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "生計を一にする親族からの取得は政令で除かれるから", correct: true },
        { text: "夫婦の取引は有利に扱うから", correct: false },
        { text: "代金を支払えば対象だから", correct: false },
      ],
      explanation:
        "生計を一にする配偶者などから取得した既存住宅は、対象になりません。根拠: 41条1項・施行令26条2項",
    },
  ],
};
