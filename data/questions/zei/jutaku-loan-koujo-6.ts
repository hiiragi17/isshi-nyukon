import type { Question } from "@/types";

/** q824 住宅ローン控除(住宅借入金等特別控除)(租税特別措置法41条)。Issue #1408 */
export const jutakuLoanKoujo6: Question = {
  id: "q824",
  topicId: "q148",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「レビュー通ってるのならマージして次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q824 参照",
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
    "所得税の住宅借入金等特別控除に関して判定せよ。なお、令和8年中に居住の用に供した場合とする。",
  lesson: [
    "令和8年中に住み始めた場合、一定期間、年末の借入金残高に応じた額を所得税額から差し引く。合計所得金額が2,000万円以下の年に限る。借入金は償還期間10年以上のものが対象(41条1項)。",
  ],
  choices: [
    {
      segments: [
        "住宅借入金等特別控除は、その者のその年分の合計所得金額が2,000万円を超える年については、適用されない。",
      ],
      correct: true,
      reasons: [
        { text: "合計所得金額2,000万円以下の年が対象だから", correct: true },
        { text: "所得の制限はないから", correct: false },
        { text: "3,000万円を超える年だけ適用されないから", correct: false },
      ],
      explanation:
        "合計所得が2,000万円以下の年に限って控除できます。根拠: 41条1項",
    },
    {
      segments: [
        "対象となる金融機関からの借入金の償還期間が8年の割賦償還である場合でも、",
        "この控除の対象となる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "償還期間が10年以上の割賦償還に限るから", correct: true },
        { text: "5年以上なら対象だから", correct: false },
        { text: "期間の定めはないから", correct: false },
      ],
      explanation:
        "償還期間が10年以上の借入金が対象です。根拠: 41条1項1号",
    },
    {
      segments: [
        "居住用家屋を居住の用に供したが、その年の12月31日前に自分の都合で転居して住まなくなった場合でも、",
        "その年分の控除を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "年末まで引き続き住んでいる年が対象だから", correct: true },
        { text: "6か月以上住めば受けられるから", correct: false },
        { text: "残高があれば受けられるから", correct: false },
      ],
      explanation:
        "控除を受けられるのは、原則として年末まで住んでいる年です。根拠: 41条1項",
    },
    {
      segments: [
        "住宅借入金等特別税額控除額の計算の基礎となる借入金の金額には、",
        "借入金の利息も含まれる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "利息に対応するものは除かれるから", correct: true },
        { text: "利息は上限まで含むから", correct: false },
        { text: "利息の半分が含まれるから", correct: false },
      ],
      explanation:
        "対象の借入金には、利息の部分は含みません。根拠: 41条1項",
    },
  ],
};
