import type { Question } from "@/types";

/** q402 広告規制(賃貸)(宅建業法32条・34条)。Issue #848 */
export const chintaiKoukoku3: Question = {
  id: "q402",
  topicId: "q11",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにするだけ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q402 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "広告規制(賃貸)",
  law: "宅建業法32条・34条",
  scenario:
    "宅地建物取引業者Aが行う建物の貸借の代理又は媒介に関する次の記述を、宅地建物取引業法に基づいて判定せよ。",
  lesson: [
    "取引態様の別。貸借に関する広告をするときは、代理か媒介かの別を明示する(34条1項)。",
    "誇大広告の禁止。所在、規模、形質、環境、交通、借賃などについて、著しく事実に相違する表示や、実際より著しく優良・有利と誤認させる表示は禁止(32条)。",
  ],
  choices: [
    {
      segments: [
        "Aは、貸借の広告をするとき、建物の環境について、著しく事実に相違する表示をしてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "環境についての表示も、禁止の対象だから", correct: true },
        { text: "禁止されるのは、借賃の表示だけだから", correct: false },
        { text: "環境は人の感じ方なので、対象外だから", correct: false },
      ],
      explanation:
        "その通り(32条)。",
    },
    {
      segments: [
        "Aは、代理人として建物の貸借を成立させる場合、その広告に、代理であることを明示しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "代理か媒介かの別は、明示が必要だから", correct: true },
        { text: "代理の場合は、明示が不要だから", correct: false },
        { text: "取引態様は、契約書に書けば足りるから", correct: false },
      ],
      explanation:
        "その通り(34条1項)。",
    },
    {
      segments: [
        "Aは、貸借の広告で、建物の規模について、実際のものよりも著しく優良であると人を誤認させる表示をしてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "規模の誤認させる表示は、禁止されているから", correct: true },
        { text: "規模の表示は、図面があれば自由だから", correct: false },
        { text: "禁止は、売買の広告だけが対象だから", correct: false },
      ],
      explanation:
        "その通り(32条)。",
    },
    {
      segments: [
        "Aが貸借の媒介をする場合の広告では、",
        "取引態様の別を明示する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "貸借の媒介の広告でも、明示が必要だから", correct: true },
        { text: "取引態様の明示は、売買だけの義務だから", correct: false },
        { text: "貸主が明示するので、業者は不要だから", correct: false },
      ],
      explanation:
        "誤り。媒介であることを明示します(34条1項)。",
    },
  ],
};
