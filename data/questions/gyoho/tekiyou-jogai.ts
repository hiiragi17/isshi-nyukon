import type { Question } from "@/types";

/** q296 国・地方公共団体、信託会社、業者間取引の扱い(○3つ) */
export const tekiyouJogai: Question = {
  id: "q296",
  topicId: "q296",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #910)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにして」で verified: true にした。人は原文を確認していない。記録は docs/verification/gyoho-verification.md の q296",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "宅建業法",
  topic: "適用の除外と特例",
  law: "宅地建物取引業法77条・78条",
  scenario: "宅地建物取引業法の適用の除外や特例について、次の記述を判定せよ。なお、信託会社は政令で定めるものを除く。",
  lesson: [
    "宅建業法の規定は、国と地方公共団体には適用されない。",
    "信託業法の免許を受けた信託会社には、免許の規定などは適用されない。ほかの規定は、国土交通大臣の免許を受けた宅建業者とみなして適用される。",
    "信託会社が宅建業を営もうとするときは、国土交通大臣に届け出る。",
    "宅建業者どうしの取引には、自ら売主の8種制限などは適用されない。",
  ],
  choices: [
    {
      segments: [
        "地方公共団体が、宅地の分譲を業として行う場合、",
        "宅地建物取引業の免許を受ける必要はない。",
      ],
      correct: true,
      reasons: [
        {
          text: "宅建業法の規定は、地方公共団体には適用されないから",
          correct: true,
        },
        {
          text: "地方公共団体は、知事の免許を当然に受けたとみなされるから",
          correct: false,
        },
        {
          text: "地方公共団体は、届出をすれば免許が不要になるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(78条1項)。",
    },
    {
      segments: [
        "信託業法の免許を受けた信託会社(政令で定めるものを除く。)が、宅地建物取引業を営もうとするときは、",
        "その旨を国土交通大臣に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "信託会社は免許が不要な代わりに、大臣への届出が必要だから",
          correct: true,
        },
        {
          text: "信託会社は、知事の免許を受ける必要があるから",
          correct: false,
        },
        {
          text: "信託会社は、何の手続もなく宅建業を営めるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(77条3項)。",
    },
    {
      segments: [
        "信託業法の免許を受けた信託会社(政令で定めるものを除く。)が宅地建物取引業を営む場合、",
        "宅地建物取引業法の規定は一切適用されないので、重要事項の説明をする必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "適用されないのは免許の規定などで、重要事項の説明は必要だから",
          correct: true,
        },
        {
          text: "信託会社には、宅建業法が全く適用されないから",
          correct: false,
        },
        {
          text: "重要事項の説明は、信託会社の場合は省略できると定められているから",
          correct: false,
        },
      ],
      explanation:
        "誤り。大臣の免許業者とみなして35条なども適用されます(77条2項)。",
    },
    {
      segments: [
        "宅地建物取引業者が自ら売主となり、買主も宅地建物取引業者である場合、",
        "事務所以外の場所でした買受けの申込みの撤回等(クーリング・オフ)の規定は適用されない。",
      ],
      correct: true,
      reasons: [
        {
          text: "業者どうしの取引には、37条の2は適用されないから",
          correct: true,
        },
        {
          text: "クーリング・オフは、買主が業者でも必ず適用されるから",
          correct: false,
        },
        {
          text: "業者どうしの取引には、宅建業法の全部が適用されないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(78条2項)。",
    },
  ],
};
