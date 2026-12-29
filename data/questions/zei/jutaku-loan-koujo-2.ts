import type { Question } from "@/types";

/** q407 住宅ローン控除(住宅借入金等特別控除)(租税特別措置法41条)。Issue #848 */
export const jutakuLoanKoujo2: Question = {
  id: "q407",
  topicId: "q148",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「tureにして」(true にする指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q407 参照",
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
    "個人Aは、令和8年中に、金融機関からの借入金で居住用家屋を新築し、自己の居住の用に供した。次の記述を判定せよ。",
  lesson: [
    "住宅ローン控除は所得税額から直接控除する税額控除。償還期間10年以上の割賦償還の借入金などが対象で、適用年は、原則として年末まで引き続き居住している年(41条1項)。",
    "居住した年やその前年・前々年に、居住用財産の3,000万円特別控除(35条1項。空き家の特例を除く)などの適用を受けると、住宅ローン控除は適用されない(41条21項)。",
  ],
  choices: [
    {
      segments: [
        "対象となる金融機関からの借入金は、契約で償還期間が10年以上の割賦償還の方法により返済することとされているものに限られる。",
      ],
      correct: true,
      reasons: [
        { text: "償還期間10年以上の割賦償還が要件だから", correct: true },
        { text: "償還期間は5年以上であればよいから", correct: false },
        { text: "一括返済の借入金も対象だから", correct: false },
      ],
      explanation:
        "その通り(41条1項1号)。",
    },
    {
      segments: [
        "控除を受けられる年は、原則として、その年の12月31日まで引き続きその家屋を居住の用に供している年に限られる。",
      ],
      correct: true,
      reasons: [
        { text: "年末まで引き続き居住している年が適用年だから", correct: true },
        { text: "住み始めた年に居住していれば、後は問われないから", correct: false },
        { text: "居住の状況は、控除の要件ではないから", correct: false },
      ],
      explanation:
        "その通り。死亡した年は、死亡の日まで見ます(41条1項)。",
    },
    {
      segments: [
        "Aが、居住の用に供した年の前年分の所得税で、居住用財産を譲渡した場合の3,000万円の特別控除(空き家の特例を除く。)の適用を受けていたときは、住宅ローン控除の適用を受けることができない。",
      ],
      correct: true,
      reasons: [
        { text: "前年の特別控除の適用があると、併用できないから", correct: true },
        { text: "年が違えば、併用できるから", correct: false },
        { text: "どちらも受けられ、有利な方を選ぶ必要はないから", correct: false },
      ],
      explanation:
        "その通り。前年・前々年の適用も対象です(41条21項)。",
    },
    {
      segments: [
        "住宅ローン控除は、",
        "控除額を所得金額から差し引く所得控除である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "所得税の額から直接差し引く税額控除だから", correct: true },
        { text: "課税価格から差し引く控除だから", correct: false },
        { text: "税率を引き下げる制度だから", correct: false },
      ],
      explanation:
        "誤り。所得税額から直接差し引く税額控除です(41条1項)。",
    },
  ],
};
