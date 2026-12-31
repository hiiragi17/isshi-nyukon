import type { Question } from "@/types";

/** q522 相続の承認と放棄(熟慮期間と手続)(民法916条・917条・924条・940条)。Issue #1096 */
export const souzokuShounin4: Question = {
  id: "q522",
  topicId: "q213",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q522 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "相続の承認と放棄(熟慮期間と手続)",
  law: "民法916条・917条・924条・940条",
  scenario:
    "相続の承認と放棄について、次の記述を判定せよ。",
  lesson: [
    "熟慮期間の起算。承認や放棄をしないで死亡した場合は、その者の相続人が知った時から(916条)。相続人が未成年者や成年被後見人なら、法定代理人が知った時から(917条)。",
    "限定承認と放棄。限定承認は、期間内に目録を作って家庭裁判所に申述する(924条)。放棄した者が財産を現に占有していれば、引き渡すまで保存する(940条1項)。",
  ],
  choices: [
    {
      segments: [
        "相続人が未成年者であるときは、熟慮期間は、その法定代理人が未成年者のために相続の開始があったことを知った時から起算する。",
      ],
      correct: true,
      reasons: [
        { text: "法定代理人が知った時から起算するから", correct: true },
        { text: "未成年者本人が知った時から起算するから", correct: false },
        { text: "成年に達した時から起算するから", correct: false },
      ],
      explanation:
        "その通り(917条)。",
    },
    {
      segments: [
        "限定承認をしようとする相続人は、熟慮期間内に、相続財産の目録を作成して家庭裁判所に提出し、限定承認をする旨を申述しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "限定承認には、目録の提出と申述が必要だから", correct: true },
        { text: "限定承認は、口頭で他の相続人に伝えれば足りるから", correct: false },
        { text: "限定承認に、期間の制限はないから", correct: false },
      ],
      explanation:
        "その通り(924条)。",
    },
    {
      segments: [
        "相続の放棄をした者は、放棄の時に相続財産を現に占有しているときは、相続人などに引き渡すまで、自己の財産におけるのと同一の注意をもって、保存しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "占有している放棄者には、保存義務があるから", correct: true },
        { text: "放棄すれば、どんな場合も義務がなくなるから", correct: false },
        { text: "放棄者には、善良な管理者の注意義務があるから", correct: false },
      ],
      explanation:
        "その通り(940条1項)。",
    },
    {
      segments: [
        "相続人が承認又は放棄をしないで死亡した場合、",
        "その者の相続人の熟慮期間は、最初の被相続人の死亡の時から起算する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "その相続人が知った時から起算するから", correct: true },
        { text: "熟慮期間は、短縮されるから", correct: false },
        { text: "承認したものとみなされるから", correct: false },
      ],
      explanation:
        "誤り。その者の相続人が、自分のために相続の開始があったと知った時からです(916条)。",
    },
  ],
};
