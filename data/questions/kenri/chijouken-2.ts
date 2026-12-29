import type { Question } from "@/types";

/** q380 地上権の内容と存続期間(民法265条・268条1項・2項・269条の2第2項)。Issue #848 */
export const chijouken2: Question = {
  id: "q380",
  topicId: "q293",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてレビュー通ったらマージして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q380 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "地上権の内容と存続期間",
  law: "民法265条・268条1項・2項・269条の2第2項",
  scenario:
    "地上権(他人の土地で工作物や竹木を持つための権利)について考える。",
  lesson: [
    "地上権の内容と範囲。工作物か竹木を持つために、他人の土地を使う権利(265条)。地下や空間の地上権は、土地を使う権利を持つ人と、その権利を目的とする権利を持つ人の全員の承諾があれば、その人がいても設定できる(269条の2第2項)。",
    "存続期間の定めがないとき。別の慣習がなければ、いつでも放棄できる。地代を払う場合は、1年前の予告か、期限が来ていない1年分の地代の支払がいる。放棄しないときは、当事者の請求で裁判所が20年以上50年以下で期間を定める(268条)。",
  ],
  choices: [
    {
      segments: [
        "地上権者は、他人の土地において工作物又は竹木を所有するため、その土地を使用する権利を有する。",
      ],
      correct: true,
      reasons: [
        { text: "地上権は、工作物や竹木を持つために土地を使う権利だから", correct: true },
        { text: "地上権は、建物の所有にしか使えないから", correct: false },
        { text: "地上権は、他人の土地を担保にする権利だから", correct: false },
      ],
      explanation:
        "その通り。建物だけでなく、橋や樹木のためにも設定できます(民法265条)。",
    },
    {
      segments: [
        "存続期間を定めず、別段の慣習もないときは、地代を支払うべき地上権者であっても、",
        "予告も地代の支払もせずに、いつでも放棄することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "地代があるときは、予告か1年分の支払が必要だから", correct: true },
        { text: "地代のある地上権は、放棄が一切できないから", correct: false },
        { text: "放棄には、裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "誤り。1年前の予告か、1年分の地代の支払が必要です(民法268条1項)。",
    },
    {
      segments: [
        "地上権者が放棄をしない場合において、当事者の請求があるときは、",
        "裁判所は、10年以上30年以下の範囲内で、その存続期間を定める。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "裁判所が定める期間は、20年以上50年以下だから", correct: true },
        { text: "裁判所は、地上権の期間を定めることができないから", correct: false },
        { text: "期間は、常に30年と法律で決まっているから", correct: false },
      ],
      explanation:
        "誤り。20年以上50年以下です(民法268条2項)。",
    },
    {
      segments: [
        "第三者がその土地を使用する権利を有している場合には、",
        "その第三者の承諾があっても、地下を目的とする地上権を設定することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "権利を持つ人全員の承諾があれば、設定できるから", correct: true },
        { text: "地下の地上権は、国や自治体しか設定できないから", correct: false },
        { text: "承諾がなくても、地下の地上権は常に設定できるから", correct: false },
      ],
      explanation:
        "誤り。土地を使う権利を持つ人と、その権利を目的とする権利を持つ人の全員の承諾があれば設定できます(民法269条の2第2項)。",
    },
  ],
};
