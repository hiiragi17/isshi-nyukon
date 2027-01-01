import type { Question } from "@/types";

/** q729 固定資産税(地方税法343条・349条の3の2・359条・364条)。Issue #1302 */
export const koteiShisanzei5: Question = {
  id: "q729",
  topicId: "q28",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q729 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000226_20260401_508AC0000000002",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "固定資産税",
  law: "地方税法343条・349条の3の2・359条・364条",
  scenario:
    "固定資産税に関して判定せよ。",
  lesson: [
    "固定資産税は所有者に課す。質権や100年超の地上権が目的の土地は、質権者・地上権者に課す(343条1項)。",
    "賦課期日は1月1日(359条)。徴収は普通徴収(364条1項)。",
  ],
  choices: [
    {
      segments: [
        "固定資産税の賦課期日は、当該年度の初日の属する年の1月1日である。",
      ],
      correct: true,
      reasons: [
        { text: "賦課期日は1月1日だから", correct: true },
        { text: "賦課期日は4月1日だから", correct: false },
        { text: "賦課期日は取得した日だから", correct: false },
      ],
      explanation:
        "賦課期日は1月1日です。根拠: 359条",
    },
    {
      segments: [
        "100年より永い存続期間の定めのある地上権の目的である土地については、固定資産税は地上権者に課する。",
      ],
      correct: true,
      reasons: [
        { text: "100年超の地上権は地上権者が納税者だから", correct: true },
        { text: "常に所有者に課するから", correct: false },
        { text: "50年超の地上権で地上権者に課するから", correct: false },
      ],
      explanation:
        "この場合は、地上権者が納税義務者です。根拠: 343条1項",
    },
    {
      segments: [
        "面積が200平方メートル以下の住宅用地に対する固定資産税の課税標準は、課税標準となるべき価格の6分の1の額である。",
      ],
      correct: true,
      reasons: [
        { text: "小規模住宅用地は6分の1だから", correct: true },
        { text: "200㎡以下は3分の1だから", correct: false },
        { text: "住宅用地に特例はないから", correct: false },
      ],
      explanation:
        "小規模住宅用地は6分の1です。根拠: 349条の3の2第2項",
    },
    {
      segments: [
        "固定資産税の徴収は、",
        "納税者が税額を申告して納付する申告納付の方法によらなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "徴収は普通徴収によるから", correct: true },
        { text: "すべて特別徴収によるから", correct: false },
        { text: "納税者が方法を選べるから", correct: false },
      ],
      explanation:
        "固定資産税は普通徴収です。納税通知書が交付されます。根拠: 364条1項",
    },
  ],
};
