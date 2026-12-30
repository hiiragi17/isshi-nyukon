import type { Question } from "@/types";

/** q435 広告開始時期の制限・取引態様の明示(宅建業法33条・34条・36条)。Issue #848 */
export const koukokuKaishi3: Question = {
  id: "q435",
  topicId: "q73",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の5問(q435〜q439)を進めてください。これまでの流れ(確認して verified: true、レビューを通ったらマージ)の範囲です。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q435 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "広告開始時期の制限・取引態様の明示",
  law: "宅建業法33条・34条・36条",
  scenario:
    "宅地建物取引業者Aは、宅地建物の広告や取引をしようとしている。次の記述を判定せよ。",
  lesson: [
    "開始時期。工事完了前は、必要な許可や確認などがあった後でなければ、広告できない。契約締結の制限は、売買と交換の締結・代理・媒介が対象(33条・36条)。",
    "取引態様の明示。売買、交換、貸借の広告では明示する。注文を受けたときは、遅滞なく明らかにする(34条)。",
  ],
  choices: [
    {
      segments: [
        "Aは、宅地の造成工事の完了前であっても、その工事に必要な都市計画法の開発許可などの処分があった後であれば、その宅地の売買に関する広告をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "必要な処分があった後は、広告の制限がないから", correct: true },
        { text: "工事が完了するまで、広告は一切できないから", correct: false },
        { text: "開発許可があっても、建物の建築確認が必ず先に必要だから", correct: false },
      ],
      explanation:
        "その通り(33条)。",
    },
    {
      segments: [
        "Aは、建物の交換の媒介に関する広告をするときは、",
        "取引態様の別を明示する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "交換の広告でも、取引態様を明示するから", correct: true },
        { text: "明示が要るのは、売買の広告だけだから", correct: false },
        { text: "媒介の場合は、明示が不要だから", correct: false },
      ],
      explanation:
        "誤り。交換でも明示します(34条1項)。",
    },
    {
      segments: [
        "Aは、必要な建築確認を受ける前であっても、未完成の建物の売買について、",
        "媒介をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "確認の前は、売買の媒介もできないから", correct: true },
        { text: "禁止されるのは、自ら売主となる場合だけだから", correct: false },
        { text: "媒介なら、時期の制限はないから", correct: false },
      ],
      explanation:
        "誤り。媒介もできません(36条)。",
    },
    {
      segments: [
        "Aは、建物の貸借に関する注文を受けた場合、取引態様の別を、",
        "契約が成立するまでに明らかにすればよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "注文を受けたら、遅滞なく明らかにするから", correct: true },
        { text: "貸借の注文では、明らかにしなくてよいから", correct: false },
        { text: "契約書面の交付の時に明らかにすれば足りるから", correct: false },
      ],
      explanation:
        "誤り。遅滞なく明らかにします(34条2項)。",
    },
  ],
};
