import type { Question } from "@/types";

/** q749 景品表示法(不当景品類及び不当表示防止法7条〜9条・36条)。Issue #1408 */
export const keihinSochi3: Question = {
  id: "q749",
  topicId: "q57",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「続けてください」(2027-01-01。q730 以降の20問を続けるかの問いへの返事)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q749 参照",
  },
  lawVersion: {
    revisionId: "337AC0000000134_20250601_504AC0000000068",
    verifiedAgainst: "2025-06-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-06-01)が基準日と一致しないため checked とする。",
  },
  category: "税・その他",
  topic: "景品表示法",
  law: "不当景品類及び不当表示防止法7条〜9条・36条",
  scenario:
    "景品表示法に基づく措置と課徴金に関して判定せよ。",
  lesson: [
    "措置命令は違反行為がなくなっていても可能(7条1項)。課徴金は対象の売上額の3%で、自主報告すれば半額になる。ただし、調査で命令を予知してからの報告は除く(8条・9条)。",
  ],
  choices: [
    {
      segments: [
        "課徴金納付命令に関し、事業者が合理的な根拠を示す資料を提出しないときは、その表示は5条1号に該当する表示と推定される。",
      ],
      correct: true,
      reasons: [
        { text: "課徴金の場面では推定にとどまるから", correct: true },
        { text: "課徴金でも該当するとみなすから", correct: false },
        { text: "提出しなくても何の効果もないから", correct: false },
      ],
      explanation:
        "課徴金では「推定」、措置命令では「みなす」です。根拠: 8条3項",
    },
    {
      segments: [
        "事業者又は事業者団体は、内閣総理大臣及び公正取引委員会の認定を受けて、表示に関する事項の協定又は規約を締結することができる。",
      ],
      correct: true,
      reasons: [
        { text: "公正競争規約は認定を受けて定めるから", correct: true },
        { text: "届け出れば足りるから", correct: false },
        { text: "業界の自由で認定はいらないから", correct: false },
      ],
      explanation:
        "表示の協定や規約(公正競争規約)は、認定を受けて定めます。根拠: 36条1項",
    },
    {
      segments: [
        "措置命令に関し、事業者が合理的な根拠を示す資料を提出しないときは、その表示は5条1号に該当する表示とみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "措置命令では該当するとみなすから", correct: true },
        { text: "推定するにとどまるから", correct: false },
        { text: "該当しないと扱うから", correct: false },
      ],
      explanation:
        "措置命令では、資料を出さなければ優良誤認とみなします。根拠: 7条2項",
    },
    {
      segments: [
        "課徴金の額は、原則として、対象となる商品の売上額に、",
        "100分の10を乗じて得た額である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "原則の率は100分の3だから", correct: true },
        { text: "100分の50だから", correct: false },
        { text: "100分の4.5が原則だから", correct: false },
      ],
      explanation:
        "原則は売上額の3%です(過去10年以内に命令を受けた場合などは4.5%)。根拠: 8条1項",
    },
  ],
};
