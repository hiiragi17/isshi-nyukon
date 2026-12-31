import type { Question } from "@/types";

/** q597 業務上の禁止事項(重要事実の不告知・報酬・断定的判断)(宅建業法47条・47条の2)。Issue #1196 */
export const gyomuKinshi4: Question = {
  id: "q597",
  topicId: "q129",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q597 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "業務上の禁止事項(重要事実の不告知・報酬・断定的判断)",
  law: "宅建業法47条・47条の2",
  scenario:
    "宅建業者の業務に関する禁止事項について、次の記述を判定せよ。",
  lesson: [
    "47条。重要な事項を故意に告げないことや不実を告げること、不当に高額の報酬を要求すること、手付の貸付けなど信用の供与で契約を誘引することを禁止。",
    "47条の2。利益が確実と誤解させる断定的判断の提供と、威迫を禁止。",
  ],
  choices: [
    {
      segments: [
        "不当に高額の報酬を要求する行為は、実際にその報酬を受け取らなくても、宅建業法に違反する。",
      ],
      correct: true,
      reasons: [
        { text: "要求する行為自体が禁止されるから", correct: true },
        { text: "受領して初めて違反だから", correct: false },
        { text: "依頼者が同意すれば違反でないから", correct: false },
      ],
      explanation:
        "その通り(47条2号)。",
    },
    {
      segments: [
        "宅建業者の従業者が、宅地の将来の値上がりについて、",
        "確実に利益が出ると告げて勧誘しても、結果として値上がりすれば違反にならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "断定的判断の提供そのものが禁止だから", correct: true },
        { text: "結果が当たれば問題ないから", correct: false },
        { text: "口頭なら禁止されないから", correct: false },
      ],
      explanation:
        "誤り。利益が確実と誤解させる断定的判断の提供は禁止です(47条の2第1項)。",
    },
    {
      segments: [
        "手付を貸し付けて契約の締結を誘引する行為は、",
        "買主が後で全額返済すれば、違反にならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "信用の供与で誘引すること自体が禁止だから", correct: true },
        { text: "返済されれば違反でないから", correct: false },
        { text: "利息を取らなければ違反でないから", correct: false },
      ],
      explanation:
        "誤り。信用の供与により誘引する行為が禁止されます(47条3号)。",
    },
    {
      segments: [
        "建物の利用制限など相手方の判断に重要な影響を及ぼす事項について、",
        "過失により知らずに告げなかった場合も、47条1号の不告知の禁止に違反する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "47条1号は故意の場合だから", correct: true },
        { text: "過失も含むから", correct: false },
        { text: "結果責任だから", correct: false },
      ],
      explanation:
        "誤り。47条1号は、故意に事実を告げず、又は不実を告げる行為を禁じます。",
    },
  ],
};
