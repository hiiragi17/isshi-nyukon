import type { Question } from "@/types";

/** q774 営業保証金(宅建業法25条・29条)。Issue #1408 */
export const eigyouHoshoukin7: Question = {
  id: "q774",
  topicId: "q31",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「業法と税を優先して作る」(2027-01-01)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q774 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "営業保証金",
  law: "宅建業法25条・29条",
  scenario:
    "営業保証金の供託と事業の開始に関して判定せよ。",
  lesson: [
    "供託した旨を届け出てから事業を始める。免許の日から3か月以内に届出がなければ催告、催告の到達から1か月以内に届出がなければ免許を取り消せる。移転で供託所が変わるとき、金銭のみなら保管替え、それ以外は新たに供託する。",
  ],
  choices: [
    {
      segments: [
        "金銭のみで営業保証金を供託している宅建業者は、主たる事務所の移転で最寄りの供託所が変わったときは、遅滞なく保管替えを請求しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "金銭のみの供託は保管替えを請求するから", correct: true },
        { text: "移転先にもう一度供託するから", correct: false },
        { text: "有効期間の更新まで待てばよいから", correct: false },
      ],
      explanation:
        "金銭だけなら、保管替えを請求します。根拠: 29条1項",
    },
    {
      segments: [
        "免許権者は、免許をした日から3か月以内に宅建業者が営業保証金を供託した旨の届出をしないときは、届出をすべき旨の催告をしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "3か月以内に届出がなければ催告が必要だから", correct: true },
        { text: "催告は任意だから", correct: false },
        { text: "6か月経過するまで催告できないから", correct: false },
      ],
      explanation:
        "3か月以内に届出がなければ、催告しなければなりません。根拠: 25条6項",
    },
    {
      segments: [
        "免許権者は、催告が到達した日から1か月以内に宅建業者が届出をしないときは、その免許を取り消すことができる。",
      ],
      correct: true,
      reasons: [
        { text: "催告から1か月以内に届出がなければ取り消せるから", correct: true },
        { text: "取り消さなければならないから", correct: false },
        { text: "催告から3か月待つ必要があるから", correct: false },
      ],
      explanation:
        "催告の到達から1か月以内に届出がないと、取り消すことができます。根拠: 25条7項",
    },
    {
      segments: [
        "宅建業者は、営業保証金を供託すれば、",
        "その旨の届出をする前であっても、事業を開始することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "届出をした後でなければ事業を開始できないから", correct: true },
        { text: "供託の日から2週間後なら開始できるから", correct: false },
        { text: "免許証の交付があれば開始できるから", correct: false },
      ],
      explanation:
        "供託しただけでは足りず、届出をしてから事業を始めます。根拠: 25条5項",
    },
  ],
};
