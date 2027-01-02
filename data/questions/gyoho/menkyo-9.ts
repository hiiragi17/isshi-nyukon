import type { Question } from "@/types";

/** q852 免許(基準・欠格事由)(宅建業法5条1項)。Issue #1516 */
export const menkyo9: Question = {
  id: "q852",
  topicId: "q15",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の２０問を作って」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q852 参照",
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
    "拘禁刑以上の刑は、執行を終えるなどしてから5年で欠格でなくなる。暴力団員でなくなった日から5年も同じ。宅建業法違反や暴行などは罰金でも5年の欠格になる(5条1項)。",
  ],
  choices: [
    {
      segments: [
        "拘禁刑以上の刑に処せられた者は、その刑の執行を終わった日から",
        "3年を経過すれば、免許を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "経過が必要な期間は5年だから", correct: true },
        { text: "期間は10年だから", correct: false },
        { text: "刑を終えれば直ちに受けられるから", correct: false },
      ],
      explanation:
        "執行を終えてから5年たたないと、免許を受けられません。根拠: 5条1項5号",
    },
    {
      segments: [
        "暴力団員でなくなった日から5年を経過しない者は、免許を受けることができない。",
      ],
      correct: true,
      reasons: [
        { text: "暴力団を離れて5年は欠格だから", correct: true },
        { text: "暴力団員でなくなれば直ちに受けられるから", correct: false },
        { text: "欠格の期間は2年だから", correct: false },
      ],
      explanation:
        "暴力団員をやめて5年たつまでは、免許を受けられません。根拠: 5条1項7号",
    },
    {
      segments: [
        "刑法の暴行罪により罰金の刑に処せられた者は、",
        "刑の執行を終わった直後であっても、免許を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "暴行罪の罰金は5年の欠格事由だから", correct: true },
        { text: "罰金刑は欠格事由にならないから", correct: false },
        { text: "暴行罪は宅建業と無関係だから", correct: false },
      ],
      explanation:
        "暴行罪は罰金でも、執行を終えてから5年は欠格です。根拠: 5条1項6号",
    },
    {
      segments: [
        "法人の役員に欠格事由に当たる者がいても、",
        "法人そのものは免許を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "役員に欠格者がいる法人は欠格だから", correct: true },
        { text: "役員を1人でも除けば申請中は問わないから", correct: false },
        { text: "欠格は個人にしか適用されないから", correct: false },
      ],
      explanation:
        "役員や政令で定める使用人に欠格者がいれば、法人も免許を受けられません。根拠: 5条1項12号",
    },
  ],
};
