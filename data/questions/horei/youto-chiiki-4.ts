import type { Question } from "@/types";

/** q670 用途地域(都市計画法9条)。Issue #1302 */
export const youtoChiiki4: Question = {
  id: "q670",
  topicId: "q7",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q670 参照",
  },
  lawVersion: {
    revisionId: "343AC0000000100_20250604_507AC0000000051",
    verifiedAgainst: "2025-06-04",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-06-04)が基準日と一致しないため checked とする。",
  },
  category: "法令上の制限",
  topic: "用途地域",
  law: "都市計画法9条",
  scenario:
    "都市計画法の地域地区の定義に関して判定せよ。",
  lesson: [
    "住居系の用途地域は「住居の環境」を守る地域。準住居地域は、道路沿いの業務の利便を増進しつつ住居の環境を保護する(9条7項)。",
    "風致地区は都市の風致の維持、防火地域・準防火地域は市街地の火災の危険の防除のために定める(9条21項・22項)。",
  ],
  choices: [
    {
      segments: [
        "第一種住居地域は、住居の環境を保護するため定める地域である。",
      ],
      correct: true,
      reasons: [
        { text: "第一種住居地域の定義どおりだから", correct: true },
        { text: "低層住宅の良好な環境を守る地域だから", correct: false },
        { text: "商業の利便を増進する地域だから", correct: false },
      ],
      explanation:
        "第一種住居地域は、住居の環境を守るための地域です。根拠: 9条5項",
    },
    {
      segments: [
        "準住居地域は、道路の沿道としての業務の利便の増進を図るため定める地域であり、",
        "住居の環境の保護は目的に含まれない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "業務の利便と調和した住居の環境の保護も目的だから", correct: true },
        { text: "住居の環境だけを保護する地域だから", correct: false },
        { text: "工業の利便を増進する地域だから", correct: false },
      ],
      explanation:
        "準住居地域は、沿道の利便と住居の環境の両方を図ります。根拠: 9条7項",
    },
    {
      segments: [
        "風致地区は、都市の風致を維持するため定める地区である。",
      ],
      correct: true,
      reasons: [
        { text: "風致地区は風致の維持が目的だから", correct: true },
        { text: "歴史的建造物の保存が目的だから", correct: false },
        { text: "農地の保全が目的だから", correct: false },
      ],
      explanation:
        "風致地区は、都市の風致を守るための地区です。根拠: 9条22項",
    },
    {
      segments: [
        "防火地域又は準防火地域は、市街地における火災の危険を防除するため定める地域である。",
      ],
      correct: true,
      reasons: [
        { text: "火災の危険を防ぐ目的の地域だから", correct: true },
        { text: "建物の高さを揃える目的の地域だから", correct: false },
        { text: "延焼ではなく避難路を確保する目的の地域だから", correct: false },
      ],
      explanation:
        "防火地域・準防火地域は、市街地の火災を防ぐための地域です。根拠: 9条21項",
    },
  ],
};
