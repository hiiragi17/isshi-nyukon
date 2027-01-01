import type { Question } from "@/types";

/** q751 免許(基準・欠格事由)(宅建業法5条1項)。Issue #1408 */
export const menkyo6: Question = {
  id: "q751",
  topicId: "q15",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「問題の続きも進めて」(2027-01-01。別のセッションに書かれ、このセッションに伝えられた指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q751 参照",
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
    "宅地建物取引業の免許の基準に関して判定せよ。",
  lesson: [
    "破産者で復権を得ない者、一定の刑に処せられて5年を経過しない者などは免許を受けられない。法人は役員や政令で定める使用人も見る(5条1項)。",
  ],
  choices: [
    {
      segments: [
        "刑法の背任罪により罰金の刑に処せられた者は、その刑の執行を終わった日から5年を経過するまで、免許を受けることができない。",
      ],
      correct: true,
      reasons: [
        { text: "背任罪は罰金でも欠格事由になるから", correct: true },
        { text: "罰金の刑は欠格事由にならないから", correct: false },
        { text: "執行を終われば直ちに受けられるから", correct: false },
      ],
      explanation:
        "背任罪は、罰金でも5年間は欠格です。根拠: 5条1項6号",
    },
    {
      segments: [
        "宅建業に関し不正又は不誠実な行為をするおそれが明らかな者は、免許を受けることができない。",
      ],
      correct: true,
      reasons: [
        { text: "おそれが明らかな者も欠格だから", correct: true },
        { text: "実際に違反した者だけが欠格だから", correct: false },
        { text: "刑を受けた場合に限られるから", correct: false },
      ],
      explanation:
        "不正や不誠実な行為のおそれが明らかなら、免許を受けられません。根拠: 5条1項9号",
    },
    {
      segments: [
        "免許を受けようとする法人の政令で定める使用人のうちに、破産手続開始の決定を受けて復権を得ない者がいる場合、その法人は免許を受けることができない。",
      ],
      correct: true,
      reasons: [
        { text: "政令で定める使用人の欠格も法人に及ぶから", correct: true },
        { text: "役員の欠格だけが法人に及ぶから", correct: false },
        { text: "使用人を解任する予定があれば足りるから", correct: false },
      ],
      explanation:
        "役員だけでなく、政令で定める使用人の欠格も見ます。根拠: 5条1項12号",
    },
    {
      segments: [
        "事務所について専任の宅地建物取引士の設置の要件を欠いていても、",
        "免許を受けた後に要件を整えれば足り、免許を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "要件を欠く者は免許を受けられないから", correct: true },
        { text: "宅建士は開業の届出までに置けばよいから", correct: false },
        { text: "設置の要件は免許と関係がないから", correct: false },
      ],
      explanation:
        "専任の宅建士の要件を欠く者には、免許されません。根拠: 5条1項15号",
    },
  ],
};
