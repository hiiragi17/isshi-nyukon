import type { Question } from "@/types";

/** q773 重要事項説明(35条)(宅建業法35条)。Issue #1408 */
export const juuyouJikou12: Question = {
  id: "q773",
  topicId: "q12",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「業法と税を優先して作る」(2027-01-01)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q773 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "重要事項説明(35条)",
  law: "宅建業法35条",
  scenario:
    "重要事項の説明の方法に関して判定せよ。",
  lesson: [
    "説明は宅建士がする。相手が求めなくても宅建士証を提示し、書面には宅建士が記名する。相手が宅建業者なら、書面の交付で足りる(35条4項・5項・6項)。",
  ],
  choices: [
    {
      segments: [
        "宅建士は、重要事項の説明をするときは、相手方から請求がなくても、宅地建物取引士証を提示しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "説明のときの提示は請求がなくても必要だから", correct: true },
        { text: "請求があった場合だけ提示すればよいから", correct: false },
        { text: "従業者証明書を示せば足りるから", correct: false },
      ],
      explanation:
        "重要事項の説明では、請求がなくても宅建士証を見せます。根拠: 35条4項",
    },
    {
      segments: [
        "重要事項の説明の相手方が宅建業者である場合、",
        "宅建業者は、書面を交付せず、口頭で要点を伝えれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "説明は省けても書面の交付は必要だから", correct: true },
        { text: "業者間では何もしなくてよいから", correct: false },
        { text: "宅建士が説明すれば書面は不要だから", correct: false },
      ],
      explanation:
        "相手が業者なら説明は不要ですが、書面の交付は必要です。根拠: 35条6項",
    },
    {
      segments: [
        "重要事項を記載した書面の交付に当たっては、",
        "専任の宅地建物取引士が記名しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "記名する宅建士は専任でなくてよいから", correct: true },
        { text: "記名は代表者がするから", correct: false },
        { text: "記名は不要で押印だけでよいから", correct: false },
      ],
      explanation:
        "記名するのは宅建士であればよく、専任である必要はありません。根拠: 35条5項",
    },
    {
      segments: [
        "宅建業者は、相手方の承諾を得なくても、",
        "重要事項を記載した書面の交付に代えて、電磁的方法で提供させることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "電磁的方法での提供には相手の承諾が必要だから", correct: true },
        { text: "電磁的方法は一切認められないから", correct: false },
        { text: "国土交通大臣の許可が必要だから", correct: false },
      ],
      explanation:
        "電磁的方法で提供するには、相手の承諾が必要です。根拠: 35条8項",
    },
  ],
};
