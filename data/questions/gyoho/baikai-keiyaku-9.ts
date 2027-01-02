import type { Question } from "@/types";

/** q854 媒介契約(一般・専任・専属専任)(宅建業法34条の2第1項・第3項・施行規則15条の9)。Issue #1516 */
export const baikaiKeiyaku9: Question = {
  id: "q854",
  topicId: "q14",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の２０問を作って」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q854 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は宅地建物取引業法の版。宅地建物取引業法施行規則の版は 332M50004000012_20260401_507M60000802002。",
  },
  category: "宅建業法",
  topic: "媒介契約(一般・専任・専属専任)",
  law: "宅建業法34条の2第1項・第3項・施行規則15条の9",
  scenario:
    "宅地建物取引業者が宅地又は建物の売買の媒介契約を締結した場合に交付する書面に関して判定せよ。",
  lesson: [
    "書面には、既存建物の状況調査のあっせん、有効期間と解除、指定流通機構への登録、報酬、標準媒介契約約款に基づくか否かなどを記載し、記名押印する(34条の2第1項)。",
  ],
  choices: [
    {
      segments: [
        "当該建物が既存の建物であるときは、依頼者に対する建物状況調査を実施する者のあっせんに関する事項を記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "状況調査のあっせんは記載事項だから", correct: true },
        { text: "調査は重要事項説明で扱うから", correct: false },
        { text: "あっせんは口頭で伝えれば足りるから", correct: false },
      ],
      explanation:
        "中古建物では、調査する人をあっせんするかを書きます。根拠: 34条の2第1項4号",
    },
    {
      segments: [
        "当該媒介契約が国土交通大臣が定める標準媒介契約約款に基づくものであるか否かの別を記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "約款に基づくかどうかは記載事項だから", correct: true },
        { text: "約款を使う場合だけ書けばよいから", correct: false },
        { text: "約款の利用は法律で義務だから", correct: false },
      ],
      explanation:
        "標準媒介契約約款によるかどうかを書きます。根拠: 34条の2第1項8号・規則15条の9第4号",
    },
    {
      segments: [
        "専任媒介契約の有効期間は、依頼者の申出があれば、",
        "3か月を超える期間を定めることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "専任の有効期間は3か月を超えられないから", correct: true },
        { text: "依頼者が望めば6か月まで可能だから", correct: false },
        { text: "有効期間の定めは自由だから", correct: false },
      ],
      explanation:
        "専任媒介の有効期間は3か月が上限で、長く定めても3か月になります。根拠: 34条の2第3項",
    },
    {
      segments: [
        "宅地建物取引業者は、媒介契約の書面を作成して記名押印し、依頼者に交付しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "書面には業者の記名押印が必要だから", correct: true },
        { text: "書面には宅建士の記名が必要だから", correct: false },
        { text: "交付は依頼者が求めたときだけだから", correct: false },
      ],
      explanation:
        "媒介契約の書面は、業者が記名押印して交付します。根拠: 34条の2第1項",
    },
  ],
};
