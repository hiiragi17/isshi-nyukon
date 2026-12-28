import type { Question } from "@/types";

/** q364 遺産分割の請求・禁止と担保責任(民法907条・908条・910条・911条)。Issue #848 */
export const isanBunkatsu2: Question = {
  id: "q364",
  topicId: "q214",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「#998はtrueにしてレビューが通ったらマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q364 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "遺産分割の請求・禁止と担保責任",
  law: "民法907条・908条・910条・911条",
  scenario:
    "被相続人の遺産を、共同相続人が分割する。",
  lesson: [
    "請求と不分割の契約。協議が調わないときは、各共同相続人は家庭裁判所に分割を請求できる(907条2項)。共同相続人は5年以内の期間で分割しない契約ができる。終期は相続開始から10年を超えられない(908条2項)。",
    "後から認知された者と担保責任。相続開始後の認知で相続人となった者が分割を請求する場合、他の相続人が分割を済ませていれば、価額のみの支払請求権を持つ(910条)。共同相続人は、売主と同じく、相続分に応じて担保の責任を負う(911条)。",
  ],
  choices: [
    {
      segments: [
        "遺産の分割について共同相続人の間で協議が調わないときは、各共同相続人は、遺産の全部又は一部の分割を家庭裁判所に請求することができる。ただし、一部の分割で他の共同相続人の利益を害するおそれがある場合の一部の分割は、この限りでない。",
      ],
      correct: true,
      reasons: [
        { text: "協議が調わないときは、家庭裁判所に分割を請求できるから", correct: true },
        { text: "協議が調わないときは、分割は一切できなくなるから", correct: false },
        { text: "家庭裁判所に請求するには、全員の同意が必要だから", correct: false },
      ],
      explanation:
        "その通り。家庭裁判所に分割を求められます(民法907条2項)。",
    },
    {
      segments: [
        "共同相続人は、",
        "7年の期間を定めて、遺産の分割をしない旨の契約をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "分割しない契約の期間は、5年以内だから", correct: true },
        { text: "分割しない契約は、期間を自由に定められるから", correct: false },
        { text: "分割しない契約は、そもそも認められないから", correct: false },
      ],
      explanation:
        "誤り。1回の期間は5年以内です(民法908条2項)。",
    },
    {
      segments: [
        "相続開始後の認知によって相続人となった者が分割を請求しようとする時に、他の共同相続人が既に分割をしていた場合、",
        "その者は、分割をやり直すことを請求することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "この場合は、価額のみによる支払の請求権を持つから", correct: true },
        { text: "認知された者には、相続分がまったくないから", correct: false },
        { text: "分割は無効になり、当然に最初からやり直すから", correct: false },
      ],
      explanation:
        "誤り。やり直しではなく、お金での支払を請求します(民法910条)。",
    },
    {
      segments: [
        "遺産の分割で取得した財産に不適合があった場合でも、",
        "他の共同相続人は、担保の責任を負わない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "共同相続人は、売主と同じく相続分に応じた担保責任を負うから", correct: true },
        { text: "遺産分割は契約ではないので、担保責任は生じないから", correct: false },
        { text: "担保責任を負うのは、被相続人だけだから", correct: false },
      ],
      explanation:
        "誤り。相続分に応じて担保責任を負います(民法911条)。",
    },
  ],
};
