import type { Question } from "@/types";

/** q721 住宅ローン控除(住宅借入金等特別控除)(租税特別措置法41条)。Issue #1302 */
export const jutakuLoanKoujo5: Question = {
  id: "q721",
  topicId: "q148",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q721 参照",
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
    "住宅借入金等特別控除に関して判定せよ。",
  lesson: [
    "新築や取得の日から6か月以内に住み始めることが必要(41条1項)。",
    "配偶者など特別な関係の人からの取得で政令で定めるものや、贈与による取得は対象外。",
  ],
  choices: [
    {
      segments: [
        "居住用家屋を新築した場合、住宅借入金等特別控除の適用を受けるには、新築の日から6か月以内に自分の居住の用に供することが必要である。",
      ],
      correct: true,
      reasons: [
        { text: "新築の日から6か月以内の居住が要件だから", correct: true },
        { text: "1年以内に住めばよいから", correct: false },
        { text: "住み始める時期は問わないから", correct: false },
      ],
      explanation:
        "新築や取得の日から6か月以内に住むことが要件です。根拠: 41条1項",
    },
    {
      segments: [
        "贈与により取得した建築後使用されたことのない居住用家屋は、この控除の対象となる取得に含まれない。",
      ],
      correct: true,
      reasons: [
        { text: "贈与による取得は対象から除かれるから", correct: true },
        { text: "贈与でも借入れがあれば対象だから", correct: false },
        { text: "親からの贈与は対象になるから", correct: false },
      ],
      explanation:
        "贈与による取得は、対象から除かれます。根拠: 41条1項",
    },
    {
      segments: [
        "住宅借入金等が無利息又は著しく低い金利となる場合として政令で定める場合におけるその借入金等は、控除の対象となる住宅借入金等に含まれない。",
      ],
      correct: true,
      reasons: [
        { text: "法律で除くと定められているから", correct: true },
        { text: "金利の高さは問わないから", correct: false },
        { text: "無利息なら控除額が増えるから", correct: false },
      ],
      explanation:
        "政令で定める無利息や低金利の借入金は、対象外です。根拠: 41条20項",
    },
    {
      segments: [
        "この控除の対象となる借入金又は債務の金額には、",
        "利息に対応するものも含まれる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "利息に対応するものは除かれるから", correct: true },
        { text: "借入れに関する支払は全部含むから", correct: false },
        { text: "利息の半分を含むから", correct: false },
      ],
      explanation:
        "利息に対応する部分は、対象の金額から除かれます。根拠: 41条1項",
    },
  ],
};
