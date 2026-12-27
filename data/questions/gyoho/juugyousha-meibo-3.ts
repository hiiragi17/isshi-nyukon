import type { Question } from "@/types";

/** q324 従業者証明書と名簿の閲覧(○3つ) */
export const juugyoushaMeibo3: Question = {
  id: "q324",
  topicId: "q75",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #944)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにして」で verified: true にした。人は原文を確認していない。記録は docs/verification/gyoho-verification.md の q324",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "宅建業法",
  topic: "従業者名簿の記載事項・標識の様式",
  law: "宅建業法48条",
  scenario: "宅地建物取引業者の従業者証明書と従業者名簿に関する次の記述を、宅地建物取引業法に基づいて判定せよ。",
  lesson: [
    "業者は、従業者に証明書を携帯させなければ、業務に従事させてはならない。",
    "従業者は、取引の関係者の請求があったら証明書を提示する。",
    "従業者名簿は事務所ごとに備え、取引の関係者の請求があれば閲覧させる。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者は、従業者に、その従業者であることを証する証明書を携帯させなければ、",
        "その者を業務に従事させてはならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "証明書を携帯させることが、業務に従事させる条件だから",
          correct: true,
        },
        {
          text: "証明書の携帯が必要なのは、宅地建物取引士だけだから",
          correct: false,
        },
        {
          text: "宅地建物取引士証を持つ者は、従業者証明書がいらないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(48条1項)。",
    },
    {
      segments: [
        "従業者は、取引の関係者の請求があったときは、",
        "従業者であることを証する証明書を提示しなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "関係者の請求があれば、証明書を提示する義務があるから",
          correct: true,
        },
        {
          text: "提示の義務があるのは、重要事項の説明の時だけだから",
          correct: false,
        },
        {
          text: "請求があっても、提示するかどうかは自由だから",
          correct: false,
        },
      ],
      explanation:
        "その通り(48条2項)。",
    },
    {
      segments: [
        "宅地建物取引業者は、取引の関係者から請求があったときは、",
        "従業者名簿をその者の閲覧に供しなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "取引の関係者の請求があれば、名簿を閲覧させる義務があるから",
          correct: true,
        },
        {
          text: "従業者名簿は、行政庁以外に見せてはならないから",
          correct: false,
        },
        {
          text: "閲覧させるのは、契約が成立した相手方だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り(48条4項)。",
    },
    {
      segments: [
        "宅地建物取引業者は、従業者名簿を、",
        "主たる事務所に一括して備えれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "従業者名簿は、事務所ごとに備えなければならないから",
          correct: true,
        },
        {
          text: "従業者名簿は、主たる事務所にあれば足りるから",
          correct: false,
        },
        {
          text: "従業者名簿は、免許権者に提出すれば備えなくてよいから",
          correct: false,
        },
      ],
      explanation:
        "誤り。事務所ごとに備えます(48条3項)。",
    },
  ],
};
