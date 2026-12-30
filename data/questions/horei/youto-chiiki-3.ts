import type { Question } from "@/types";

/** q417 用途地域(都市計画法9条・13条、建築基準法91条)。Issue #848 */
export const youtoChiiki3: Question = {
  id: "q417",
  topicId: "q7",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の５問は確認してtrueにしてまたレビューを通してからマージ」(別セッションから中継)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q417 参照",
  },
  lawVersion: {
    revisionId: "343AC0000000100_20250604_507AC0000000051",
    verifiedAgainst: "2025-06-04",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。都市計画法の版の施行日と基準日が一致しないので checked。revisionId は都市計画法の版。建築基準法の版は 325AC0000000201_20260401_507AC0000000068。",
  },
  category: "法令上の制限",
  topic: "用途地域",
  law: "都市計画法9条・13条、建築基準法91条",
  scenario:
    "用途地域に関する次の記述を判定せよ。",
  lesson: [
    "地域の目的。第一種低層住居専用地域は低層住宅の良好な住居の環境を保護する地域。近隣商業地域は、近隣の住民への日用品の供給が主な内容(都市計画法9条)。",
    "定め方。市街化区域には少なくとも用途地域を定め、市街化調整区域には原則として定めない(13条)。敷地が2つの用途地域にわたるとき、用途の制限は、敷地の過半の属する地域の規定を適用する(建築基準法91条)。",
  ],
  choices: [
    {
      segments: [
        "第一種低層住居専用地域は、低層住宅に係る良好な住居の環境を保護するため定める地域である。",
      ],
      correct: true,
      reasons: [
        { text: "低層住宅の住環境を守る地域だから", correct: true },
        { text: "中高層住宅の住環境を守る地域だから", correct: false },
        { text: "日用品の店舗の利便を増やす地域だから", correct: false },
      ],
      explanation:
        "その通り(都市計画法9条1項)。",
    },
    {
      segments: [
        "近隣商業地域は、",
        "主として商業その他の業務の利便を増進するため定める地域である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "これは商業地域の定義だから", correct: true },
        { text: "これは準工業地域の定義だから", correct: false },
        { text: "近隣商業地域は、住居の環境を守る地域だから", correct: false },
      ],
      explanation:
        "誤り。近隣の住民への日用品の供給が主な内容です(都市計画法9条9項)。",
    },
    {
      segments: [
        "市街化調整区域については、",
        "少なくとも用途地域を定めるものとされている。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "市街化調整区域は、原則として用途地域を定めないから", correct: true },
        { text: "市街化調整区域には、例外なく定められないから", correct: false },
        { text: "用途地域は、都市計画区域外だけに定めるから", correct: false },
      ],
      explanation:
        "誤り。原則として定めません(都市計画法13条1項7号)。",
    },
    {
      segments: [
        "建築物の敷地が2つの用途地域にわたる場合、用途の制限は、",
        "敷地の面積が小さい方の地域の規定が適用される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "敷地の過半の属する地域の規定が適用されるから", correct: true },
        { text: "常に制限の緩い方の規定が適用されるから", correct: false },
        { text: "地域ごとに敷地を分けて適用するから", correct: false },
      ],
      explanation:
        "誤り。過半の属する地域の規定です(建築基準法91条)。",
    },
  ],
};
