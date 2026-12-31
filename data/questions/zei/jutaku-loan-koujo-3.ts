import type { Question } from "@/types";

/** q682 住宅ローン控除(住宅借入金等特別控除)(租税特別措置法41条)。Issue #1302 */
export const jutakuLoanKoujo3: Question = {
  id: "q682",
  topicId: "q148",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q682 参照",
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
    "控除額は、年末の住宅借入金等の残高(借入限度額を超えるときは限度額)に控除率を掛ける。100円未満は切り捨てる(41条2項)。",
    "対象となる取得。国内の居住用家屋が対象。配偶者など特別の関係者からの一定の取得や、贈与によるものは除く(41条1項)。",
  ],
  choices: [
    {
      segments: [
        "住宅借入金等特別税額控除額は、原則として、その年の12月31日の住宅借入金等の残高(借入限度額を超える場合は借入限度額)に控除率を乗じた金額(100円未満の端数は切り捨て)である。",
      ],
      correct: true,
      reasons: [
        { text: "年末残高に控除率を掛けて計算するから", correct: true },
        { text: "当初の借入額に控除率を掛けるから", correct: false },
        { text: "支払った利息の額に控除率を掛けるから", correct: false },
      ],
      explanation:
        "年末の残高に控除率を掛け、100円未満は切り捨てます。根拠: 41条2項",
    },
    {
      segments: [
        "贈与により取得した建築後使用されたことのない居住用家屋は、この控除の対象となる取得に含まれない。",
      ],
      correct: true,
      reasons: [
        { text: "贈与による取得は除かれるから", correct: true },
        { text: "贈与でも対象になるから", correct: false },
        { text: "贈与は半額だけ対象になるから", correct: false },
      ],
      explanation:
        "贈与でもらった家は、控除の対象外です。根拠: 41条1項",
    },
    {
      segments: [
        "配偶者その他の特別の関係がある者からの取得で政令で定めるものは、この控除の対象となる取得から除かれる。",
      ],
      correct: true,
      reasons: [
        { text: "特別の関係がある者からの取得は除かれるから", correct: true },
        { text: "親族からの取得もすべて対象だから", correct: false },
        { text: "配偶者からの取得だけは対象だから", correct: false },
      ],
      explanation:
        "配偶者など特別な関係の人からの一定の取得は、対象外です。根拠: 41条1項",
    },
    {
      segments: [
        "個人が国外において居住用家屋を新築した場合も、",
        "住宅借入金等特別控除の適用を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "国内の家屋の新築等が対象だから", correct: true },
        { text: "国外の家屋は控除率が半分になるから", correct: false },
        { text: "国外の家屋は翌年から対象だから", correct: false },
      ],
      explanation:
        "対象は、国内の家屋です。根拠: 41条1項",
    },
  ],
};
