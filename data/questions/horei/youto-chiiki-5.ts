import type { Question } from "@/types";

/** q717 用途地域(都市計画法9条・13条、建築基準法91条)。Issue #1302 */
export const youtoChiiki5: Question = {
  id: "q717",
  topicId: "q7",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q717 参照",
  },
  lawVersion: {
    revisionId: "343AC0000000100_20250604_507AC0000000051",
    verifiedAgainst: "2025-06-04",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-06-04)が基準日と一致しないため checked とする。revisionId は都市計画法の版。建築基準法の版は 325AC0000000201_20260401_507AC0000000068。",
  },
  category: "法令上の制限",
  topic: "用途地域",
  law: "都市計画法9条・13条、建築基準法91条",
  scenario:
    "用途地域に関して判定せよ。",
  lesson: [
    "住居系の地域は「住居の環境を保護」、商業系・工業系は「利便を増進」が目的(9条)。",
    "市街化区域は少なくとも用途地域を定め、市街化調整区域は原則として定めない(13条1項7号)。",
  ],
  choices: [
    {
      segments: [
        "田園住居地域は、農業の利便の増進を図りつつ、これと調和した低層住宅に係る良好な住居の環境を保護するため定める地域である。",
      ],
      correct: true,
      reasons: [
        { text: "田園住居地域の目的の定義どおりだから", correct: true },
        { text: "農地の宅地化を進める地域だから", correct: false },
        { text: "中高層住宅の環境を守る地域だから", correct: false },
      ],
      explanation:
        "農業と低層住宅の環境の調和を図る地域です。根拠: 都市計画法9条8項",
    },
    {
      segments: [
        "準工業地域は、主として環境の悪化をもたらすおそれのない工業の利便を増進するため定める地域である。",
      ],
      correct: true,
      reasons: [
        { text: "準工業地域の目的の定義どおりだから", correct: true },
        { text: "主として工業の利便を増進する地域だから", correct: false },
        { text: "工業の利便を増進し住宅を禁じる地域だから", correct: false },
      ],
      explanation:
        "環境を悪化させるおそれのない工業の利便を図ります。根拠: 都市計画法9条11項",
    },
    {
      segments: [
        "市街化調整区域については、原則として用途地域を定めないものとされている。",
      ],
      correct: true,
      reasons: [
        { text: "調整区域は市街化を抑えるから原則定めないから", correct: true },
        { text: "調整区域にも必ず定めるから", correct: false },
        { text: "調整区域では定めることが一切できないから", correct: false },
      ],
      explanation:
        "市街化調整区域は、原則として用途地域を定めません。根拠: 都市計画法13条1項7号",
    },
    {
      segments: [
        "建築物の敷地が用途の制限が異なる2つの地域にわたる場合は、",
        "敷地の面積が小さい方の地域の用途の制限が、敷地全体に適用される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "敷地の過半が属する地域の制限を適用するから", correct: true },
        { text: "それぞれの部分に別々に適用するから", correct: false },
        { text: "厳しい方の制限を適用するから", correct: false },
      ],
      explanation:
        "用途の制限は、敷地の過半が属する地域の規定を適用します。根拠: 建築基準法91条",
    },
  ],
};
