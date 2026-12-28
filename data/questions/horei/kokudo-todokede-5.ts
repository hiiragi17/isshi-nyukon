import type { Question } from "@/types";

/** q262 規制区域の許可と事後届出の罰則・期間の延長(○3つ) */
export const kokudoTodokede5: Question = {
  id: "q262",
  topicId: "q25",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #869)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「True にして」で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q262",
  },
  lawVersion: {
    revisionId: "349AC1000000092_20250601_504AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2025-06-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日と基準日が一致しないので checked。",
  },
  category: "法令上の制限",
  topic: "事後届出",
  law: "国土利用計画法14条・18条・24条・47条",
  scenario: "国土利用計画法に関する次の記述を判定せよ。",
  lesson: [
    "規制区域では、土地の売買等に知事の許可が必要。許可のない契約は効力を生じない。",
    "当事者が国や地方公共団体などのときは、知事との協議の成立が許可とみなされる。",
    "事後届出をしない者や虚偽の届出をした者には罰則がある。",
    "勧告の期間は、合理的な理由があれば3週間の範囲内で延長できる。",
  ],
  choices: [
    {
      segments: [
        "規制区域内の土地について、知事の許可を受けないで締結した土地売買等の契約は、",
        "その効力を生じない。",
      ],
      correct: true,
      reasons: [
        {
          text: "許可を受けない契約は、効力が生じないと定められているから",
          correct: true,
        },
        {
          text: "契約は有効で、罰則があるだけだから",
          correct: false,
        },
        {
          text: "知事が取り消すまでは、有効だから",
          correct: false,
        },
      ],
      explanation:
        "その通り。規制区域は許可制です(14条3項)。",
    },
    {
      segments: [
        "規制区域内の土地売買等の当事者の一方が地方公共団体である場合、",
        "その機関と知事との協議が成立すれば、許可があったものとみなされる。",
      ],
      correct: true,
      reasons: [
        {
          text: "国等が当事者のときは、協議の成立が許可とみなされるから",
          correct: true,
        },
        {
          text: "地方公共団体が当事者の契約は、許可も協議も要らないから",
          correct: false,
        },
        {
          text: "地方公共団体も、民間と同じ許可申請が必要だから",
          correct: false,
        },
      ],
      explanation:
        "その通り。協議が許可の代わりになります(18条1項)。",
    },
    {
      segments: [
        "事後届出について虚偽の届出をした者は、",
        "罰則の対象となる。",
      ],
      correct: true,
      reasons: [
        {
          text: "虚偽の届出には、拘禁刑又は罰金の定めがあるから",
          correct: true,
        },
        {
          text: "罰則があるのは、届出をしなかった者だけだから",
          correct: false,
        },
        {
          text: "虚偽の届出は、勧告の対象になるだけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り。届出をしない場合と同じ罰則です(47条)。",
    },
    {
      segments: [
        "知事は、合理的な理由があるときは、",
        "6週間の範囲内で、勧告をする期間を延長することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "延長できるのは、3週間の範囲内だから",
          correct: true,
        },
        {
          text: "勧告の期間は、どんな理由があっても延長できないから",
          correct: false,
        },
        {
          text: "延長には、上限が定められていないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。延長は3週間の範囲内です(24条3項)。",
    },
  ],
};
