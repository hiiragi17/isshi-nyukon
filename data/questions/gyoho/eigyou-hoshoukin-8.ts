import type { Question } from "@/types";

/** q834 営業保証金(宅建業法25条3項・施行規則15条)。Issue #1516 */
export const eigyouHoshoukin8: Question = {
  id: "q834",
  topicId: "q31",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q834 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は宅地建物取引業法の版。宅地建物取引業法施行規則の版は 332M50004000012_20260401_507M60000802002。",
  },
  category: "宅建業法",
  topic: "営業保証金",
  law: "宅建業法25条3項・施行規則15条",
  scenario:
    "営業保証金に充てる有価証券の価額に関して判定せよ。",
  lesson: [
    "有価証券で充てるときの評価は、国債が額面の100%、地方債と政府保証債が90%、その他の債券が80%(規則15条)。",
  ],
  choices: [
    {
      segments: [
        "国債証券を営業保証金に充てる場合、その価額は、原則として額面金額である。",
      ],
      correct: true,
      reasons: [
        { text: "国債は額面どおりに評価するから", correct: true },
        { text: "国債は額面の90%で評価するから", correct: false },
        { text: "国債は時価で評価するから", correct: false },
      ],
      explanation:
        "国債は額面の金額で評価します。根拠: 規則15条1項1号",
    },
    {
      segments: [
        "政府がその債務について保証契約をした債券を営業保証金に充てる場合、その価額は、額面金額の100分の90である。",
      ],
      correct: true,
      reasons: [
        { text: "政府保証債は額面の90%だから", correct: true },
        { text: "政府保証債は額面どおりだから", correct: false },
        { text: "政府保証債は額面の80%だから", correct: false },
      ],
      explanation:
        "政府保証債は、額面の90%で評価します。根拠: 規則15条1項2号",
    },
    {
      segments: [
        "国債証券、地方債証券及び政府がその債務について保証契約をした債券以外の債券を充てる場合、その価額は、額面金額の100分の80である。",
      ],
      correct: true,
      reasons: [
        { text: "その他の債券は額面の80%だから", correct: true },
        { text: "その他の債券は充てられないから", correct: false },
        { text: "その他の債券は額面の70%だから", correct: false },
      ],
      explanation:
        "その他の債券は、額面の80%で評価します。根拠: 規則15条1項3号",
    },
    {
      segments: [
        "地方債証券を営業保証金に充てる場合、その価額は、",
        "国債証券と同じく、額面金額の全額である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "地方債は額面の90%だから", correct: true },
        { text: "地方債は額面の80%だから", correct: false },
        { text: "地方債は充てられないから", correct: false },
      ],
      explanation:
        "地方債は、額面の90%で評価します。根拠: 規則15条1項2号",
    },
  ],
};
