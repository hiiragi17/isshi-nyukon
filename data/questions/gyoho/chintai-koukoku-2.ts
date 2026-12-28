import type { Question } from "@/types";

/** q311 貸借の広告と取引態様の明示(○1つ) */
export const chintaiKoukoku2: Question = {
  id: "q311",
  topicId: "q11",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #928)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにしていい」で verified: true にした。人は原文を確認していない。記録は docs/verification/gyoho-verification.md の q311",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "宅建業法",
  topic: "広告規制(賃貸)",
  law: "宅建業法32条・34条",
  scenario: "宅地建物取引業者Aが行う建物の貸借の代理又は媒介に関する次の記述を、宅地建物取引業法に基づいて判定せよ。",
  lesson: [
    "広告をするときも、注文を受けたときも、取引態様の別を明らかにする。貸借の代理・媒介でも同じ。",
    "借賃などについて、著しく事実に相違する表示や、実際より著しく有利と誤認させる表示は禁止。",
  ],
  choices: [
    {
      segments: [
        "Aは、建物の貸借に関する広告をするときは、",
        "代理して貸借を成立させるか、媒介して成立させるかの別を明示しなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "貸借の広告でも、取引態様の別の明示が必要だから",
          correct: true,
        },
        {
          text: "取引態様の明示は、売買の広告にだけ必要だから",
          correct: false,
        },
        {
          text: "取引態様は、契約のときに伝えれば足りるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(34条1項)。",
    },
    {
      segments: [
        "Aが取引態様の別を明示した広告を見た者から注文を受けた場合、",
        "Aは、その者に改めて取引態様の別を明らかにする必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "注文を受けたときは、遅滞なく明らかにする義務が別にあるから",
          correct: true,
        },
        {
          text: "広告で明示していれば、注文のときの義務は免除されるから",
          correct: false,
        },
        {
          text: "注文者が求めたときにだけ、明らかにすればよいから",
          correct: false,
        },
      ],
      explanation:
        "誤り。注文を受けたら遅滞なく明らかにします(34条2項)。",
    },
    {
      segments: [
        "建物の借賃について著しく事実に相違する表示をしても、",
        "貸借の広告であれば、宅地建物取引業法の誇大広告の禁止に違反しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "誇大広告の禁止は、借賃についての表示にも及ぶから",
          correct: true,
        },
        {
          text: "誇大広告の禁止は、売買の広告だけが対象だから",
          correct: false,
        },
        {
          text: "借賃の表示は、当事者の合意で決まるから対象外だから",
          correct: false,
        },
      ],
      explanation:
        "誤り。借賃の表示も対象です(32条)。",
    },
    {
      segments: [
        "Aは、建物の貸借の媒介の注文を受けたときは、",
        "契約が成立した後に、取引態様の別を明らかにすれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "取引態様の別は、注文を受けたら遅滞なく明らかにするから",
          correct: true,
        },
        {
          text: "契約が成立するまでは、明らかにする義務がないから",
          correct: false,
        },
        {
          text: "貸借の媒介では、取引態様を明らかにする義務がないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。注文を受けたら遅滞なくです(34条2項)。",
    },
  ],
};
