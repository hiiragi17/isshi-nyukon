import type { Question } from "@/types";

/** q772 重要事項説明(35条)(宅建業法35条1項11号、施行規則16条の3)。Issue #1408 */
export const juuyouJikou11: Question = {
  id: "q772",
  topicId: "q12",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「業法と税を優先して作る」(2027-01-01)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q772 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は宅地建物取引業法の版。宅地建物取引業法施行規則の版は 332M50004000012_20260401_507M60000802002。",
  },
  category: "宅建業法",
  topic: "重要事項説明(35条)",
  law: "宅建業法35条1項11号、施行規則16条の3",
  scenario:
    "支払金又は預り金の保全措置に関する重要事項の説明について判定せよ。説明の相手方は宅建業者ではないものとする。",
  lesson: [
    "支払金・預り金を受領するときは、保全措置を講ずるかどうかと、講ずる場合の概要を説明する。50万円未満のもの、41条などで保全する手付金等、業者が売主等で登記以後に受けるもの、報酬は除く(施行規則16条の3)。",
  ],
  choices: [
    {
      segments: [
        "宅建業者が支払金又は預り金を受領しようとする場合は、保全措置を講ずるかどうかを説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "保全措置を講ずるかどうかが説明事項だから", correct: true },
        { text: "保全措置を講ずる場合だけ説明するから", correct: false },
        { text: "保全措置は必ず講じるので説明は不要だから", correct: false },
      ],
      explanation:
        "講じない場合も、講じないことを説明します。根拠: 35条1項11号",
    },
    {
      segments: [
        "受領する額が50万円未満の預り金は、支払金又は預り金の保全措置の説明の対象にならない。",
      ],
      correct: true,
      reasons: [
        { text: "50万円未満は説明の対象から除かれるから", correct: true },
        { text: "金額にかかわらずすべて対象だから", correct: false },
        { text: "除かれるのは10万円未満だから", correct: false },
      ],
      explanation:
        "受領額が50万円未満なら、説明の対象外です。根拠: 施行規則16条の3第1号",
    },
    {
      segments: [
        "宅建業者が受け取る報酬は、支払金又は預り金の保全措置の説明の対象にならない。",
      ],
      correct: true,
      reasons: [
        { text: "報酬は支払金・預り金から除かれるから", correct: true },
        { text: "報酬も50万円以上なら対象だから", correct: false },
        { text: "報酬は手付金と同じ扱いだから", correct: false },
      ],
      explanation:
        "報酬は、説明の対象から除かれます。根拠: 施行規則16条の3第4号",
    },
    {
      segments: [
        "支払金又は預り金の保全措置を講ずるかどうかの説明に関し、",
        "宅建業者は、受領する支払金又は預り金について必ず保全措置を講じなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "講ずるかどうかを説明する事項で義務ではないから", correct: true },
        { text: "50万円以上は銀行の保証が義務だから", correct: false },
        { text: "業者間取引に限って義務だから", correct: false },
      ],
      explanation:
        "35条は、講ずるかどうかと内容の説明を求める規定です。根拠: 35条1項11号",
    },
  ],
};
