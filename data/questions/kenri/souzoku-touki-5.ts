import type { Question } from "@/types";

/** q579 遺産分割(協議・分割の効力・処分された財産)(民法906条の2・907条・909条)。Issue #1196 */
export const souzokuTouki5: Question = {
  id: "q579",
  topicId: "q214",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q579 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "遺産分割(協議・分割の効力・処分された財産)",
  law: "民法906条の2・907条・909条",
  scenario:
    "Aが死亡し、共同相続人がB、C及びDである場合の遺産分割に関して、次の記述を判定せよ。",
  lesson: [
    "分割の方法。遺言の禁止などがなければ、いつでも協議で全部か一部を分割でき、協議が調わなければ家庭裁判所に請求できる(907条)。",
    "効力と処分。分割は相続開始の時にさかのぼる。第三者の権利は害せない(909条)。分割前に処分された財産は、全員の同意で存在するとみなせる。処分した相続人の同意は要らない(906条の2)。",
  ],
  choices: [
    {
      segments: [
        "遺言で禁じられた場合などを除き、B、C及びDは、いつでも協議で遺産の一部の分割をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "一部だけの分割もできるから", correct: true },
        { text: "全部の分割しかできないから", correct: false },
        { text: "家庭裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "その通り(907条1項)。",
    },
    {
      segments: [
        "遺産の分割前にBが遺産の預金を処分した場合、その財産が遺産として存在するとみなすには、",
        "Bを含む共同相続人の全員の同意が必要である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "処分した相続人の同意は不要だから", correct: true },
        { text: "B一人の同意で足りるから", correct: false },
        { text: "そのような制度はないから", correct: false },
      ],
      explanation:
        "誤り。処分した相続人の同意は必要ありません(906条の2第2項)。",
    },
    {
      segments: [
        "遺産の分割は、",
        "分割の協議が成立した時から効力を生ずる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相続開始の時にさかのぼるから", correct: true },
        { text: "登記の時からだから", correct: false },
        { text: "家庭裁判所の許可の時からだから", correct: false },
      ],
      explanation:
        "誤り。相続開始の時にさかのぼって効力を生じます(909条)。",
    },
    {
      segments: [
        "遺産の分割の協議が調わないときでも、",
        "各共同相続人は、その分割を家庭裁判所に請求することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "家庭裁判所に請求できるから", correct: true },
        { text: "協議が唯一の方法だから", correct: false },
        { text: "遺言がないと請求できないから", correct: false },
      ],
      explanation:
        "誤り。各共同相続人は、家庭裁判所に分割を請求できます(907条2項)。",
    },
  ],
};
