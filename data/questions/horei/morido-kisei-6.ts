import type { Question } from "@/types";

/** q747 盛土規制(盛土規制法12条・15条・16条・21条)。Issue #1408 */
export const moridoKisei6: Question = {
  id: "q747",
  topicId: "q26",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「続けてください」(2027-01-01。q730 以降の20問を続けるかの問いへの返事)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q747 参照",
  },
  lawVersion: {
    revisionId: "336AC0000000191_20250601_504AC0000000068",
    verifiedAgainst: "2025-06-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-06-01)が基準日と一致しないため checked とする。",
  },
  category: "法令上の制限",
  topic: "盛土規制",
  law: "盛土規制法12条・15条・16条・21条",
  scenario:
    "宅地造成等工事規制区域内の工事に関して判定せよ。",
  lesson: [
    "規制区域内の宅地造成等の工事は、原則として知事の許可が必要(12条1項)。指定時に行っている工事は21日以内に届出(21条1項)。",
  ],
  choices: [
    {
      segments: [
        "国又は都道府県が行う工事は、都道府県知事との協議が成立することをもって、許可があったものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "国などは協議の成立で許可とみなすから", correct: true },
        { text: "国の工事は手続がいらないから", correct: false },
        { text: "国も通常の許可申請が必要だから", correct: false },
      ],
      explanation:
        "国などは、知事との協議の成立で許可とみなされます。根拠: 15条1項",
    },
    {
      segments: [
        "許可を受けた者が、主務省令で定める軽微な変更をしたときは、遅滞なく、その旨を知事に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "軽微な変更は事後の届出だから", correct: true },
        { text: "軽微な変更も許可が必要だから", correct: false },
        { text: "何の手続もいらないから", correct: false },
      ],
      explanation:
        "軽微な変更は、許可ではなく届出です。根拠: 16条2項",
    },
    {
      segments: [
        "公共施設用地を宅地に転用した者は、原則として、転用した日から14日以内に、知事に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "転用は14日以内の届出だから", correct: true },
        { text: "21日以内に届け出るから", correct: false },
        { text: "事前の許可が必要だから", correct: false },
      ],
      explanation:
        "公共施設用地の転用は、14日以内に届け出ます。根拠: 21条4項",
    },
    {
      segments: [
        "許可を受けた宅地造成の計画を変更する場合は、軽微な変更でなくても、",
        "知事への届出で足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "軽微でない変更は知事の許可が必要だから", correct: true },
        { text: "市町村長への届出でよいから", correct: false },
        { text: "完了検査で足りるから", correct: false },
      ],
      explanation:
        "軽微でない変更には、知事の許可が必要です。根拠: 16条1項",
    },
  ],
};
