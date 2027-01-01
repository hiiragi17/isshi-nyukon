import type { Question } from "@/types";

/** q782 媒介契約(一般・専任・専属専任)(宅建業法34条の2第1項・2項)。Issue #1408 */
export const baikaiKeiyaku7: Question = {
  id: "q782",
  topicId: "q14",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「業法と税を優先して作る」(2027-01-01)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q782 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "媒介契約(一般・専任・専属専任)",
  law: "宅建業法34条の2第1項・2項",
  scenario:
    "宅地又は建物の売買の媒介契約書面に関して判定せよ。",
  lesson: [
    "媒介契約書面は業者が記名押印して交付する。価額又は評価額、他の業者への依頼の可否、建物状況調査の実施者のあっせん、有効期間と解除、指定流通機構への登録、報酬などを記載する。価額に意見を述べるときは根拠を示す。",
  ],
  choices: [
    {
      segments: [
        "宅建業者は、建物が既存の建物であるときは、建物状況調査を実施する者のあっせんに関する事項を媒介契約書面に記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "あっせんに関する事項が記載事項だから", correct: true },
        { text: "調査をした場合だけ記載するから", correct: false },
        { text: "依頼者が希望した場合だけ記載するから", correct: false },
      ],
      explanation:
        "既存の建物では、調査者のあっせんに関する事項を記載します。根拠: 34条の2第1項4号",
    },
    {
      segments: [
        "宅建業者は、売買すべき価額又は評価額について意見を述べるときは、その根拠を明らかにしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "価額の意見には根拠の明示が必要だから", correct: true },
        { text: "根拠は依頼者が請求した場合だけ示すから", correct: false },
        { text: "根拠は不動産鑑定士しか示せないから", correct: false },
      ],
      explanation:
        "価額の意見には、根拠を示します。根拠: 34条の2第2項",
    },
    {
      segments: [
        "媒介契約を締結した宅建業者は、所定の事項を記載した書面に記名押印して、依頼者に交付しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "記名押印して交付するのは宅建業者だから", correct: true },
        { text: "依頼者が請求した場合だけ交付すればよいから", correct: false },
        { text: "宅建士が説明すれば交付は不要だから", correct: false },
      ],
      explanation:
        "媒介契約書面は、宅建業者が記名押印して交付します。根拠: 34条の2第1項",
    },
    {
      segments: [
        "一般媒介契約を締結した宅建業者は、",
        "報酬に関する事項を媒介契約書面に記載する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "報酬は媒介の種類を問わず記載事項だから", correct: true },
        { text: "一般媒介では書面の交付が不要だから", correct: false },
        { text: "報酬は37条書面に記載するから", correct: false },
      ],
      explanation:
        "報酬に関する事項は、一般媒介でも記載します。根拠: 34条の2第1項7号",
    },
  ],
};
