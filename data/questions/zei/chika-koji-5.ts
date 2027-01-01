import type { Question } from "@/types";

/** q724 地価公示(地価公示法2条・6条・8条・9条)。Issue #1302 */
export const chikaKoji5: Question = {
  id: "q724",
  topicId: "q30",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q724 参照",
  },
  lawVersion: {
    revisionId: "344AC0000000049_20250601_504AC0000000068",
    verifiedAgainst: "2025-06-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-06-01)が基準日と一致しないため checked とする。",
  },
  category: "税・その他",
  topic: "地価公示",
  law: "地価公示法2条・6条・8条・9条",
  scenario:
    "地価公示法に関して判定せよ。",
  lesson: [
    "土地鑑定委員会が毎年1回、2人以上の不動産鑑定士の鑑定評価を求めて、標準地の正常な価格を判定する(2条1項)。",
    "不動産鑑定士の鑑定評価と、収用できる事業の取得価格は、公示価格を規準にする(8条・9条)。",
  ],
  choices: [
    {
      segments: [
        "不動産鑑定士は、公示区域内の土地について鑑定評価を行う場合において、その土地の正常な価格を求めるときは、公示価格を規準としなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "正常な価格を求めるときは公示価格が規準だから", correct: true },
        { text: "公示価格は参考にすぎないから", correct: false },
        { text: "取引価格だけを規準とするから", correct: false },
      ],
      explanation:
        "正常な価格を求める鑑定評価は、公示価格を規準にします。根拠: 8条",
    },
    {
      segments: [
        "土地鑑定委員会は、標準地の正常な価格を判定するにあたり、",
        "1人の不動産鑑定士の鑑定評価を求めれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "2人以上の鑑定評価が必要だから", correct: true },
        { text: "鑑定評価は不要だから", correct: false },
        { text: "市町村長の意見で判定するから", correct: false },
      ],
      explanation:
        "2人以上の不動産鑑定士の鑑定評価を求めます。根拠: 2条1項",
    },
    {
      segments: [
        "標準地の正常な価格は、その土地に建物がある場合には、",
        "建物の価格も含めて判定する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "建物などがないものとして判定するから", correct: true },
        { text: "建物込みの取引価格を使うから", correct: false },
        { text: "建物の価格を半分含めるから", correct: false },
      ],
      explanation:
        "建物などや使用を制限する権利がないものとした価格です。根拠: 2条2項",
    },
    {
      segments: [
        "土地収用法などで土地を収用できる事業を行う者が、公示区域内の土地を事業のために取得する場合の取得価格は、",
        "公示価格を指標として定めるよう努めれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "公示価格を規準としなければならないから", correct: true },
        { text: "当事者が自由に定められるから", correct: false },
        { text: "固定資産税評価額を使うから", correct: false },
      ],
      explanation:
        "取得価格を定めるときは、公示価格を規準にします。根拠: 9条",
    },
  ],
};
