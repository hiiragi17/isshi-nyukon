import type { Question } from "@/types";

/** q494 寄与分と特別寄与料(上限と請求)(民法904条の2・904条の3・1050条)。Issue #1096 */
export const kiyobunTokubetsuJueki3: Question = {
  id: "q494",
  topicId: "q273",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q494 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "寄与分と特別寄与料(上限と請求)",
  law: "民法904条の2・904条の3・1050条",
  scenario:
    "相続における寄与について、次の記述を判定せよ。",
  lesson: [
    "寄与分。協議が調わなければ家庭裁判所が定める。寄与分は、相続開始時の財産の価額から遺贈の価額を引いた残額を超えられない(904条の2第3項)。",
    "請求の要件と期間。寄与分の請求は、遺産の分割の請求などがある場合にできる(904条の2第4項)。10年経過後の分割でも、10年経過前に家庭裁判所に分割請求していれば適用できる(904条の3第1号)。特別寄与料にも、遺贈を引いた残額の上限がある(1050条4項)。",
  ],
  choices: [
    {
      segments: [
        "相続開始の時から10年を経過した後にする遺産の分割でも、10年を経過する前に相続人が家庭裁判所に遺産の分割の請求をしたときは、寄与分の規定が適用される。",
      ],
      correct: true,
      reasons: [
        { text: "10年を経過する前に分割請求をしていれば、例外だから", correct: true },
        { text: "10年を過ぎると、どんな場合も適用されないから", correct: false },
        { text: "寄与分は、期間の制限を受けないから", correct: false },
      ],
      explanation:
        "その通り(904条の3第1号)。",
    },
    {
      segments: [
        "寄与分は、被相続人が相続開始の時において有した財産の価額から",
        "遺贈の価額を控除した残額を超えて定めることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "遺贈を控除した残額が、上限だから", correct: true },
        { text: "寄与分は、遺贈より常に優先されるから", correct: false },
        { text: "寄与分の額には、上限がないから", correct: false },
      ],
      explanation:
        "誤り。超えられません(904条の2第3項)。",
    },
    {
      segments: [
        "協議が調わない場合の寄与分を定める請求は、",
        "遺産の分割の請求がなくても、いつでも単独ですることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "分割の請求などがある場合にできるから", correct: true },
        { text: "寄与分は、協議でしか定められないから", correct: false },
        { text: "請求できるのは、被相続人の生前だけだから", correct: false },
      ],
      explanation:
        "誤り。分割請求などが前提です(904条の2第4項)。",
    },
    {
      segments: [
        "特別寄与料の額は、被相続人が相続開始の時において有した財産の価額から",
        "遺贈の価額を控除した残額を超えることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "特別寄与料にも、同じ上限があるから", correct: true },
        { text: "特別寄与料は、遺贈より優先されるから", correct: false },
        { text: "上限は、家庭裁判所が自由に決めるから", correct: false },
      ],
      explanation:
        "誤り。超えられません(1050条4項)。",
    },
  ],
};
