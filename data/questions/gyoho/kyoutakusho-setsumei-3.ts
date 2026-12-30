import type { Question } from "@/types";

/** q411 供託所等に関する説明(宅建業法35条の2)。Issue #848 */
export const kyoutakushoSetsumei3: Question = {
  id: "q411",
  topicId: "q37",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「確認してtrueにして」(別セッションから中継)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q411 参照",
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
    "宅建業者Aの供託所等に関する説明についての次の記述を判定せよ。なお、Aが保証協会の社員である場合、弁済業務開始日は経過しているものとする。",
  lesson: [
    "誰に・いつ。宅建業者でない相手方等に対して、契約が成立するまでの間に説明するようにしなければならない(35条の2)。",
    "何を。社員でなければ営業保証金の供託所と所在地。社員であれば、社員である旨、協会の名称・住所・事務所の所在地と、弁済業務保証金の供託所と所在地。",
  ],
  choices: [
    {
      segments: [
        "Aが保証協会の社員でないときは、宅建業者でない買主Bに対し、契約が成立するまでの間に、営業保証金を供託した主たる事務所の最寄りの供託所及びその所在地について説明をするようにしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "社員でない業者は、営業保証金の供託所を説明するから", correct: true },
        { text: "説明は、契約が成立した後でよいから", correct: false },
        { text: "営業保証金の供託所は、説明事項ではないから", correct: false },
      ],
      explanation:
        "その通り(35条の2第1号)。",
    },
    {
      segments: [
        "Aが保証協会の社員であるときは、宅建業者でない買主Bに対し、契約が成立するまでの間に、社員である旨、当該協会の名称、住所及び事務所の所在地、弁済業務保証金の供託所及びその所在地について説明をするようにしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "社員である業者の説明事項だから", correct: true },
        { text: "社員であれば、説明は不要になるから", correct: false },
        { text: "説明するのは、協会の名称だけでよいから", correct: false },
      ],
      explanation:
        "その通り(35条の2第2号)。",
    },
    {
      segments: [
        "Aが建物の貸借の媒介をする場合でも、借主となる者が宅建業者でなければ、Aは、契約が成立するまでの間に、供託所等に関する説明をするようにしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "貸借の相手方等にも、説明が必要だから", correct: true },
        { text: "貸借の媒介では、説明は不要だから", correct: false },
        { text: "説明が必要なのは、自ら売主となる場合だけだから", correct: false },
      ],
      explanation:
        "その通り。貸借の契約も対象です(35条の2)。",
    },
    {
      segments: [
        "Aは、宅建業者でない買主Bに対する供託所等に関する説明として、",
        "供託している営業保証金又は弁済業務保証金の額を説明するようにしなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "法が定める説明事項に、供託した額は含まれないから", correct: true },
        { text: "額は説明事項だが、書面で足りるから", correct: false },
        { text: "額は、宅建業者の相手方にだけ説明するから", correct: false },
      ],
      explanation:
        "誤り。説明事項に金額はありません(35条の2)。",
    },
  ],
};
