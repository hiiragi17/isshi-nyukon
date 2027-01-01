import type { Question } from "@/types";

/** q756 地上権(民法267条〜269条の2・229条)。Issue #1408 */
export const chijouken5: Question = {
  id: "q756",
  topicId: "q293",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「問題の続きも進めて」(2027-01-01。別のセッションに書かれ、このセッションに伝えられた指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q756 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "地上権",
  law: "民法267条〜269条の2・229条",
  scenario:
    "Aの土地にBが地上権を持つ場合に関して判定せよ。",
  lesson: [
    "地代を払うべき地上権者が、期間の定めも慣習もない権利を放棄するには、1年前の予告か1年分の地代が必要(268条1項)。相隣関係の規定は準用される(267条)。",
  ],
  choices: [
    {
      segments: [
        "地上権が消滅した時の工作物などの収去について、269条1項と異なる慣習があるときは、その慣習に従う。",
      ],
      correct: true,
      reasons: [
        { text: "収去については異なる慣習が優先するから", correct: true },
        { text: "法律の規定が常に慣習に優先するから", correct: false },
        { text: "慣習は裁判所の許可がある場合だけ使うから", correct: false },
      ],
      explanation:
        "異なる慣習があれば、慣習に従います。根拠: 269条2項",
    },
    {
      segments: [
        "地代を払うべきBが、存続期間の定めも別段の慣習もない地上権を放棄する場合で、予告によるときは、",
        "6か月前に予告をすれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "予告は1年前にする必要があるから", correct: true },
        { text: "予告なしにいつでも放棄できるから", correct: false },
        { text: "3か月前の予告で足りるから", correct: false },
      ],
      explanation:
        "1年前に予告するか、期限が来ていない1年分の地代を払います。根拠: 268条1項",
    },
    {
      segments: [
        "境界線上の工作物の共有の推定(229条)は、",
        "地上権の設定前に設けられた工作物についても、地上権者に準用される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "準用は地上権の設定後の工作物に限られるから", correct: true },
        { text: "地上権者には相隣関係の規定が一切ないから", correct: false },
        { text: "設置の時期にかかわらず準用されるから", correct: false },
      ],
      explanation:
        "229条の準用は、地上権の設定後に設けた工作物に限られます。根拠: 267条ただし書",
    },
    {
      segments: [
        "土地の使用収益の権利者が承諾して地下の地上権が設定された場合、",
        "その承諾をした権利者は、その後も地上権の行使を妨げることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "承諾して設定されると行使を妨げられないから", correct: true },
        { text: "承諾はいつでも撤回して妨げられるから", correct: false },
        { text: "地下の利用は常に上の権利が優先するから", correct: false },
      ],
      explanation:
        "承諾して設定された場合、その権利者は地上権の行使を妨げられません。根拠: 269条の2第2項",
    },
  ],
};
