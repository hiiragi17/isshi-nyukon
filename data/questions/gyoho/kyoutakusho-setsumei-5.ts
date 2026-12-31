import type { Question } from "@/types";

/** q633 供託所等に関する説明(宅建業法35条の2)。Issue #1302 */
export const kyoutakushoSetsumei5: Question = {
  id: "q633",
  topicId: "q37",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q633 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "供託所等に関する説明",
  law: "宅建業法35条の2",
  scenario:
    "宅地建物取引業者Aが、宅建業者でないBに宅地を売る場合の供託所等の説明に関して、次の記述を判定せよ。",
  lesson: [
    "時期。業者は、相手方(宅建業者を除く)に、契約が成立するまでの間に、供託所等について説明をするようにしなければならない(35条の2)。",
    "内容。保証協会の社員でなければ営業保証金の供託所。社員なら社員である旨、協会の名称など(弁済業務開始日前は両方)(35条の2)。",
  ],
  choices: [
    {
      segments: [
        "Aが保証協会の社員でないときは、営業保証金を供託した主たる事務所の最寄りの供託所及びその所在地を説明するようにしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "社員でない場合の説明事項だから", correct: true },
        { text: "供託所の説明は不要だから", correct: false },
        { text: "支店の最寄りの供託所を説明するから", correct: false },
      ],
      explanation:
        "社員でなければ、営業保証金の供託所を伝えます。根拠: 35条の2第1号",
    },
    {
      segments: [
        "Aは、供託所等に関する説明を、",
        "契約が成立した後、37条書面の交付と同時にすれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "契約が成立するまでの間に説明するから", correct: true },
        { text: "契約後でもよいから", correct: false },
        { text: "引渡しまでに説明すればよいから", correct: false },
      ],
      explanation:
        "説明は契約成立前が原則です。根拠: 35条の2",
    },
    {
      segments: [
        "Bが宅建業者でないときであっても、",
        "Aが保証協会の社員であれば、供託所等の説明はまったく不要である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "社員でも社員である旨などを説明するから", correct: true },
        { text: "協会が説明するから", correct: false },
        { text: "宅建士証の提示で足りるから", correct: false },
      ],
      explanation:
        "社員であれば、社員である旨や協会の供託所を伝えます。根拠: 35条の2第2号",
    },
    {
      segments: [
        "Aが保証協会の社員で、弁済業務開始日以後であるとき、",
        "社員である旨などではなく、営業保証金の供託所だけを説明するようにする。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "開始日以後は社員の事項を説明するから", correct: true },
        { text: "営業保証金を供託しているから", correct: false },
        { text: "両方を省略できるから", correct: false },
      ],
      explanation:
        "開始日以後は、社員である旨・協会・協会の供託所を説明します。根拠: 35条の2第2号",
    },
  ],
};
