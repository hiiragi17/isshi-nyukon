import type { Question } from "@/types";

/** q493 相続人の不存在(清算人の職務)(民法954条・955条・956条・957条)。Issue #1096 */
export const souzokuninFusonzai3: Question = {
  id: "q493",
  topicId: "q335",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q493 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "相続人の不存在(清算人の職務)",
  law: "民法954条・955条・956条・957条",
  scenario:
    "相続人のあることが明らかでないため、Aの相続財産の清算人が選任された場合について、次の記述を判定せよ。",
  lesson: [
    "清算人の職務。相続債権者や受遺者の請求があれば、相続財産の状況を報告する(954条)。請求の申出をすべき旨の公告期間は2か月以上(957条1項)。",
    "相続人が現れた場合。法人は成立しなかったものとみなすが、清算人が権限内でした行為の効力は妨げない(955条)。清算人の代理権は、相続人が承認した時に消滅する(956条1項)。",
  ],
  choices: [
    {
      segments: [
        "相続財産の清算人は、相続債権者又は受遺者の請求があるときは、その請求をした者に相続財産の状況を報告しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "請求があれば、状況を報告する義務があるから", correct: true },
        { text: "清算人は、裁判所にだけ報告すればよいから", correct: false },
        { text: "報告は、相続人が現れた後だけだから", correct: false },
      ],
      explanation:
        "その通り(954条)。",
    },
    {
      segments: [
        "相続人のあることが明らかになったときは、相続財産の法人は成立しなかったものとみなされるが、清算人がその権限内でした行為の効力は妨げられない。",
      ],
      correct: true,
      reasons: [
        { text: "法人は不成立でも、権限内の行為は有効だから", correct: true },
        { text: "清算人の行為は、すべて無効になるから", correct: false },
        { text: "相続人が現れても、法人は存続するから", correct: false },
      ],
      explanation:
        "その通り(955条)。",
    },
    {
      segments: [
        "相続財産の清算人の代理権は、相続人が相続の承認をした時に消滅する。",
      ],
      correct: true,
      reasons: [
        { text: "相続人が承認すれば、代理の必要がなくなるから", correct: true },
        { text: "代理権は、相続人が現れた時に直ちに消滅するから", correct: false },
        { text: "代理権は、清算人が辞任するまで続くから", correct: false },
      ],
      explanation:
        "その通り(956条1項)。",
    },
    {
      segments: [
        "相続財産の清算人がすべての相続債権者及び受遺者に請求の申出を公告するときは、",
        "その期間は、1か月あれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "申出の期間は、2か月以上でなければならないから", correct: true },
        { text: "公告は、そもそも必要がないから", correct: false },
        { text: "期間は、清算人が自由に決められるから", correct: false },
      ],
      explanation:
        "誤り。2か月以上です(957条1項)。",
    },
  ],
};
