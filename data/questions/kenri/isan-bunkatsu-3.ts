import type { Question } from "@/types";

/** q477 遺産分割(分割前の処分・分割の禁止)(民法906条の2・908条)。Issue #1096 */
export const isanBunkatsu3: Question = {
  id: "q477",
  topicId: "q214",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q477 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "遺産分割(分割前の処分・分割の禁止)",
  law: "民法906条の2・908条",
  scenario:
    "共同相続における遺産の分割について、次の記述を判定せよ。",
  lesson: [
    "分割前の処分。分割前に遺産の財産が処分されても、共同相続人全員の同意で、分割の時に遺産にあるものとみなせる。相続人が自分で処分したときは、その人の同意は要らない(906条の2)。",
    "遺言と審判。被相続人は、遺言で分割方法を定めるか第三者に委託でき、5年以内の期間で分割を禁止できる(908条1項)。家庭裁判所も特別の事由があれば5年以内で禁止でき、終期は相続開始から10年を超えられない(908条4項)。",
  ],
  choices: [
    {
      segments: [
        "遺産の分割前に遺産に属する財産が処分された場合でも、共同相続人は、その全員の同意により、その財産が分割の時に遺産として存在するものとみなすことができる。",
      ],
      correct: true,
      reasons: [
        { text: "全員の同意があれば、遺産にあるものと扱えるから", correct: true },
        { text: "処分された財産は、どんな場合も分割の対象にできないから", correct: false },
        { text: "この扱いには、家庭裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "その通り(906条の2第1項)。",
    },
    {
      segments: [
        "共同相続人の一人が遺産の分割前に遺産の財産を処分した場合、この財産を遺産として扱うには、",
        "処分をしたその相続人の同意も得なければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "処分をした相続人の同意は、要らないから", correct: true },
        { text: "処分した相続人が、単独で決められるから", correct: false },
        { text: "相続人全員の同意があっても、遺産として扱えないから", correct: false },
      ],
      explanation:
        "誤り。その人の同意は不要です(906条の2第2項)。",
    },
    {
      segments: [
        "家庭裁判所は、特別の事由があるときは、",
        "相続開始の時から10年を超える期間を定めて、遺産の分割を禁ずることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "禁止の期間の終期は、10年を超えられないから", correct: true },
        { text: "家庭裁判所は、分割を禁ずることが一切できないから", correct: false },
        { text: "家庭裁判所の禁止には、期間の定めが不要だから", correct: false },
      ],
      explanation:
        "誤り。終期は10年以内です(908条4項)。",
    },
    {
      segments: [
        "被相続人は、遺言で遺産の分割の方法を定めることはできるが、",
        "その方法を定めることを第三者に委託することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "遺言で、第三者に委託することもできるから", correct: true },
        { text: "分割の方法は、相続人だけが決められるから", correct: false },
        { text: "遺言で決められるのは、相続分だけだから", correct: false },
      ],
      explanation:
        "誤り。委託もできます(908条1項)。",
    },
  ],
};
