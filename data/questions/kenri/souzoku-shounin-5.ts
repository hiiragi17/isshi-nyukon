import type { Question } from "@/types";

/** q588 限定承認の手続と効果(民法925条・926条・927条・936条)。Issue #1196 */
export const souzokuShounin5: Question = {
  id: "q588",
  topicId: "q213",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q588 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "限定承認の手続と効果",
  law: "民法925条・926条・927条・936条",
  scenario:
    "相続の限定承認に関して、次の記述を判定せよ。",
  lesson: [
    "効果。限定承認をすると、相続人が被相続人に対して持っていた権利義務は消滅しなかったものとみなす(925条)。限定承認者は固有財産におけるのと同一の注意で相続財産の管理を続ける(926条1項)。",
    "公告。限定承認者は、5日以内に、債権者と受遺者に申出をするよう公告する。期間は2か月を下れない(927条1項)。相続人が数人なら、家庭裁判所が相続人の中から清算人を選ぶ(936条1項)。この場合の公告は、清算人の選任があった後10日以内にする(936条3項)。",
  ],
  choices: [
    {
      segments: [
        "相続人が限定承認をしたときは、その被相続人に対して有した権利義務は、消滅しなかったものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "限定承認では混同が生じないから", correct: true },
        { text: "権利義務は混同で消滅するから", correct: false },
        { text: "権利だけ消えるから", correct: false },
      ],
      explanation:
        "その通り(925条)。",
    },
    {
      segments: [
        "限定承認者は、限定承認をした後、相続債権者及び受遺者に公告をする必要があるが、その公告で定める申出の期間は、",
        "1か月以上であれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "2か月を下れないから", correct: true },
        { text: "期間の定めは不要だから", correct: false },
        { text: "5日以内だから", correct: false },
      ],
      explanation:
        "誤り。申出の期間は2か月を下ることができません(927条1項)。",
    },
    {
      segments: [
        "相続人が数人ある場合には、家庭裁判所は、相続人の中から、相続財産の清算人を選任しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "共同相続の限定承認では清算人を選ぶから", correct: true },
        { text: "清算人は第三者から選ぶから", correct: false },
        { text: "相続人全員がそれぞれ清算するから", correct: false },
      ],
      explanation:
        "その通り(936条1項)。",
    },
    {
      segments: [
        "限定承認者は、その固有財産におけるのと同一の注意をもって、相続財産の管理を継続しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "固有財産と同じ注意で管理を続けるから", correct: true },
        { text: "善良な管理者の注意だから", correct: false },
        { text: "管理の義務はないから", correct: false },
      ],
      explanation:
        "その通り(926条1項)。",
    },
  ],
};
