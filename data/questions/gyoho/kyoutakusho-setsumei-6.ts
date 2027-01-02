import type { Question } from "@/types";

/** q810 供託所等に関する説明(宅建業法35条の2)。Issue #1408 */
export const kyoutakushoSetsumei6: Question = {
  id: "q810",
  topicId: "q37",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「レビュー通ってるのならマージして次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q810 参照",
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
    "宅地建物取引業者の供託所等に関する説明について判定せよ。",
  lesson: [
    "供託所等の説明は、契約が成立するまでの間にするようにする。相手方が宅建業者なら対象外。社員でない業者は営業保証金の供託所を、保証協会の社員は社員である旨や協会の名称などを説明する(35条の2)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者は、建物の売買の媒介をする場合、相手方が宅地建物取引業者であるときは、供託所等に関する説明の対象とならない。",
      ],
      correct: true,
      reasons: [
        { text: "相手方が宅建業者の場合は説明の対象から除かれるから", correct: true },
        { text: "業者には書面で説明する必要があるから", correct: false },
        { text: "売買では相手を問わず説明の対象だから", correct: false },
      ],
      explanation:
        "宅建業者は、供託所等の説明の相手方から除かれます。根拠: 35条の2",
    },
    {
      segments: [
        "保証協会の社員である宅地建物取引業者は、弁済業務開始日の前においては、",
        "社員である旨を説明すれば、営業保証金の供託所を説明する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "開始日前は両方を説明するようにするから", correct: true },
        { text: "開始日前は何も説明しなくてよいから", correct: false },
        { text: "説明するのは弁済業務開始日以後だけだから", correct: false },
      ],
      explanation:
        "弁済業務開始日の前は、営業保証金の供託所と、社員である旨などの両方を説明します。根拠: 35条の2",
    },
    {
      segments: [
        "宅地建物取引業者は、供託所等に関する説明を、",
        "宅地建物取引士をしてさせなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "35条の2は宅建士による説明を求めていないから", correct: true },
        { text: "宅建士でなければ説明できないから", correct: false },
        { text: "専任の宅建士に限られるから", correct: false },
      ],
      explanation:
        "供託所等の説明は、宅建士でなくてもできます。根拠: 35条の2",
    },
    {
      segments: [
        "宅地建物取引業者は、供託所等に関する説明を、",
        "宅地又は建物の引渡しの日までにすれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "契約が成立するまでの間にするようにするから", correct: true },
        { text: "登記の申請までにすればよいから", correct: false },
        { text: "代金を全部受け取るまででよいから", correct: false },
      ],
      explanation:
        "説明は、契約が成立するまでの間にします。根拠: 35条の2",
    },
  ],
};
