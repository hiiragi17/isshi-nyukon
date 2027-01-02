import type { Question } from "@/types";

/** q791 免許(基準・欠格事由)(宅建業法5条1項)。Issue #1408 */
export const menkyo7: Question = {
  id: "q791",
  topicId: "q15",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q791 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "免許(基準・欠格事由)",
  law: "宅建業法5条1項",
  scenario:
    "宅地建物取引業の免許の欠格事由に関して判定せよ。",
  lesson: [
    "拘禁刑以上の刑は、罪名を問わず、執行を終わるなどした日から5年は免許を受けられない(5条1項5号)。罰金刑は、宅建業法違反、暴力団対策法違反、傷害・暴行・脅迫・背任の罪などに限る(同項6号)。",
  ],
  choices: [
    {
      segments: [
        "拘禁刑以上の刑に処せられ、その刑の執行を終わった日から5年を経過しない者は、免許を受けることができない。",
      ],
      correct: true,
      reasons: [
        { text: "拘禁刑以上の刑は罪名を問わず欠格事由だから", correct: true },
        { text: "宅建業法違反の罪に限られるから", correct: false },
        { text: "執行猶予がなければ3年でよいから", correct: false },
      ],
      explanation:
        "拘禁刑以上なら、どの罪でも5年間は免許を受けられません。根拠: 5条1項5号",
    },
    {
      segments: [
        "刑法の傷害罪により罰金の刑に処せられ、その刑の執行を終わった日から5年を経過しない者は、免許を受けることができない。",
      ],
      correct: true,
      reasons: [
        { text: "傷害罪の罰金刑は欠格事由だから", correct: true },
        { text: "罰金刑はすべて欠格事由でないから", correct: false },
        { text: "傷害罪は拘禁刑の場合に限るから", correct: false },
      ],
      explanation:
        "傷害罪は、罰金刑でも欠格事由です。根拠: 5条1項6号",
    },
    {
      segments: [
        "破産手続開始の決定を受けた者であっても、復権を得れば、5年の経過を待たずに免許を受けることができる。",
      ],
      correct: true,
      reasons: [
        { text: "欠格事由は復権を得ない間だけだから", correct: true },
        { text: "復権の日から5年の経過が必要だから", correct: false },
        { text: "破産した者は一生免許を受けられないから", correct: false },
      ],
      explanation:
        "破産者は、復権を得れば、すぐに免許を受けられます。根拠: 5条1項1号",
    },
    {
      segments: [
        "刑法の過失傷害の罪により罰金の刑に処せられた者は、",
        "その刑の執行を終わった日から5年を経過しなければ、免許を受けることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "過失傷害の罰金刑は欠格事由に挙げられていないから", correct: true },
        { text: "罰金刑は2年の経過で足りるから", correct: false },
        { text: "過失傷害は免許取消しの事由だけになるから", correct: false },
      ],
      explanation:
        "欠格事由になる罰金刑の罪に、過失傷害は含まれません。根拠: 5条1項6号",
    },
  ],
};
