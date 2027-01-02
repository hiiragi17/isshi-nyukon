import type { Question } from "@/types";

/** q867 登録免許税(登録免許税法別表第一第1号)。Issue #1516 */
export const tourokuMenkyozei9: Question = {
  id: "q867",
  topicId: "q51",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の２０問を作って」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q867 参照",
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
  law: "登録免許税法別表第一第1号",
  scenario:
    "不動産の登記の登録免許税の税率(租税特別措置法の軽減がないもの)に関して判定せよ。",
  lesson: [
    "所有権の保存は0.4%、相続や合併の移転は0.4%、贈与などその他の原因の移転は2%。地上権や賃借権の設定は1%、抵当権の設定は債権金額の0.4%(別表第一)。",
  ],
  choices: [
    {
      segments: [
        "相続による所有権の移転の登記の税率は、不動産の価額の1,000分の4である。",
      ],
      correct: true,
      reasons: [
        { text: "相続の移転は1,000分の4だから", correct: true },
        { text: "相続の移転は1,000分の20だから", correct: false },
        { text: "相続の移転は非課税だから", correct: false },
      ],
      explanation:
        "相続の移転登記は、価額の0.4%です。根拠: 別表第一第1号(2)イ",
    },
    {
      segments: [
        "贈与による所有権の移転の登記の税率は、不動産の価額の",
        "1,000分の4である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "贈与はその他の原因で1,000分の20だから", correct: true },
        { text: "贈与の移転は1,000分の10だから", correct: false },
        { text: "贈与の移転は1,000分の15だから", correct: false },
      ],
      explanation:
        "贈与は「その他の原因」なので、2%(1,000分の20)です。根拠: 別表第一第1号(2)ハ",
    },
    {
      segments: [
        "抵当権の設定の登記の課税標準は、",
        "不動産の価額である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "抵当権の課税標準は債権金額だから", correct: true },
        { text: "課税標準は借入の利息だから", correct: false },
        { text: "課税標準は固定資産税額だから", correct: false },
      ],
      explanation:
        "抵当権の設定は、債権金額(根抵当は極度金額)が基準です。根拠: 別表第一第1号(5)",
    },
    {
      segments: [
        "地上権の設定の登記の税率は、不動産の価額の",
        "1,000分の4である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "地上権の設定は1,000分の10だから", correct: true },
        { text: "地上権の設定は1,000分の20だから", correct: false },
        { text: "地上権の設定は1,000分の2だから", correct: false },
      ],
      explanation:
        "地上権の設定は1%(1,000分の10)です。根拠: 別表第一第1号(3)イ",
    },
  ],
};
