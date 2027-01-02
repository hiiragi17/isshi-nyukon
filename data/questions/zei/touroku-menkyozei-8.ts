import type { Question } from "@/types";

/** q827 登録免許税(登録免許税法3条・10条・15条・18条・19条)。Issue #1408 */
export const tourokuMenkyozei8: Question = {
  id: "q827",
  topicId: "q51",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「レビュー通ってるのならマージして次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q827 参照",
  },
  lawVersion: {
    revisionId: "342AC0000000035_20260401_507AC0000000052",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "登録免許税",
  law: "登録免許税法3条・10条・15条・18条・19条",
  scenario:
    "不動産の登記に係る登録免許税に関して判定せよ。",
  lesson: [
    "課税標準は登記の時の不動産の価額(他の権利はないものとする)。課税標準が1,000円未満なら1,000円、税額が1,000円未満なら1,000円(10条・15条・19条)。",
  ],
  choices: [
    {
      segments: [
        "登録免許税の課税標準の金額の全額が1,000円に満たないときは、課税標準は1,000円となる。",
      ],
      correct: true,
      reasons: [
        { text: "課税標準の最低額は1,000円だから", correct: true },
        { text: "切り捨てて0円になるから", correct: false },
        { text: "1万円が最低額だから", correct: false },
      ],
      explanation:
        "課税標準が1,000円に満たなければ、1,000円とします。根拠: 15条",
    },
    {
      segments: [
        "同一の申請書により二以上の登記を受ける場合の登録免許税の額は、各登記の税率を適用して計算した金額の合計金額である。",
      ],
      correct: true,
      reasons: [
        { text: "合計して計算するから", correct: true },
        { text: "最も高い額だけを納めるから", correct: false },
        { text: "最も低い額だけを納めるから", correct: false },
      ],
      explanation:
        "まとめて申請しても、それぞれの税額を足します。根拠: 18条",
    },
    {
      segments: [
        "登記を受ける者が二人以上あるときは、これらの者は、連帯して登録免許税を納付する義務を負う。",
      ],
      correct: true,
      reasons: [
        { text: "連帯納付の義務があるから", correct: true },
        { text: "持分に応じて分割して納めるだけだから", correct: false },
        { text: "代表者だけが納めるから", correct: false },
      ],
      explanation:
        "共同で登記を受ける人は、連帯して納めます。根拠: 3条",
    },
    {
      segments: [
        "地上権が設定されている土地の所有権の移転の登記の課税標準は、",
        "地上権の価額を控除した額である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "他の権利がないものとした場合の価額によるから", correct: true },
        { text: "地上権の価額の半分を控除するから", correct: false },
        { text: "固定資産税額を控除するから", correct: false },
      ],
      explanation:
        "地上権などがあっても、ないものとした価額が課税標準です。根拠: 10条1項",
    },
  ],
};
