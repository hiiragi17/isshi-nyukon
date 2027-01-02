import type { Question } from "@/types";

/** q771 重要事項説明(35条)(宅建業法35条1項14号、施行規則16条の4の3)。Issue #1408 */
export const juuyouJikou10: Question = {
  id: "q771",
  topicId: "q12",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「業法と税を優先して作る」(2027-01-01)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q771 参照",
  },
  lawVersion: {
    revisionId: "332M50004000012_20260401_507M60000802002",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "重要事項説明(35条)",
  law: "宅建業法35条1項14号、施行規則16条の4の3",
  scenario:
    "建物の調査の記録に関する重要事項の説明について判定せよ。説明の相手方は宅建業者ではないものとする。",
  lesson: [
    "石綿の調査結果の記録、昭和56年6月1日より前に着工した建物の耐震診断の内容は、建物の売買でも貸借でも説明する。住宅性能評価を受けた新築住宅である旨は、売買と交換で説明する。",
  ],
  choices: [
    {
      segments: [
        "建物の貸借の媒介において、石綿の使用の有無の調査の結果が記録されているときは、その内容を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "石綿の調査記録は貸借でも説明事項だから", correct: true },
        { text: "売買の場合に限られるから", correct: false },
        { text: "石綿が使用されていた場合に限られるから", correct: false },
      ],
      explanation:
        "記録があれば、貸借でもその内容を説明します。根拠: 施行規則16条の4の3第4号",
    },
    {
      segments: [
        "建物の貸借の媒介において、石綿の使用の有無の調査の結果が記録されていないときは、",
        "宅建業者は、自ら石綿の調査を実施して、その結果を説明しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "記録があるときに内容を説明すれば足りるから", correct: true },
        { text: "調査は貸主に必ずさせなければならないから", correct: false },
        { text: "宅建士が目視で確認すればよいから", correct: false },
      ],
      explanation:
        "説明するのは記録がある場合の内容です。業者に調査の義務はありません。根拠: 施行規則16条の4の3第4号",
    },
    {
      segments: [
        "昭和56年6月1日より前に新築の工事に着手した建物が、建築士の耐震診断を受けたものであっても、",
        "建物の貸借の媒介では、その内容を説明する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "耐震診断の内容は貸借でも説明事項だから", correct: true },
        { text: "耐震診断は売買だけの事項だから", correct: false },
        { text: "建築士の診断は説明の対象外だから", correct: false },
      ],
      explanation:
        "耐震診断の内容は、建物の貸借でも説明します。根拠: 施行規則16条の4の3第5号",
    },
    {
      segments: [
        "建物が住宅性能評価を受けた新築住宅である場合、",
        "その旨は、建物の貸借の媒介においても説明しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "住宅性能評価の旨は貸借では説明事項でないから", correct: true },
        { text: "新築住宅は貸借でもすべて説明するから", correct: false },
        { text: "評価を受けた旨は説明事項でないから", correct: false },
      ],
      explanation:
        "住宅性能評価を受けた新築住宅である旨は、貸借では説明事項ではありません。根拠: 施行規則16条の4の3第6号",
    },
  ],
};
