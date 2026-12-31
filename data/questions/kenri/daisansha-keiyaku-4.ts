import type { Question } from "@/types";

/** q629 第三者のためにする契約(権利の発生と解除)(民法537条・538条・539条)。Issue #1196 */
export const daisanshaKeiyaku4: Question = {
  id: "q629",
  topicId: "q291",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q629 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "第三者のためにする契約(権利の発生と解除)",
  law: "民法537条・538条・539条",
  scenario:
    "AとBが、BがCにある給付をする契約を結んだ場合に関して、次の記述を判定せよ。",
  lesson: [
    "権利の発生。第三者は債務者に直接給付を請求できる。権利は、第三者が債務者に利益を受ける意思を表示した時に発生する(537条)。",
    "変更・解除。権利発生後は、当事者は変更や消滅ができない。不履行があっても、第三者の承諾がなければ解除できない(538条)。債務者の抗弁は第三者にも対抗できる(539条)。",
  ],
  choices: [
    {
      segments: [
        "契約の成立時にCがまだ特定していなくても、そのためにこの契約の効力は妨げられない。",
      ],
      correct: true,
      reasons: [
        { text: "特定していなくても有効だから", correct: true },
        { text: "特定が必要だから", correct: false },
        { text: "Cの同意がないと無効だから", correct: false },
      ],
      explanation:
        "その通り(537条2項)。",
    },
    {
      segments: [
        "Cの権利が発生した後は、Bが給付をしない場合でも、Aは、Cの承諾を得なければ、契約を解除することができない。",
      ],
      correct: true,
      reasons: [
        { text: "解除には第三者の承諾が必要だから", correct: true },
        { text: "自由に解除できるから", correct: false },
        { text: "解除はできないから", correct: false },
      ],
      explanation:
        "その通り(538条2項)。",
    },
    {
      segments: [
        "Bは、AとBの契約に基づく抗弁をもって、Cに対抗することができる。",
      ],
      correct: true,
      reasons: [
        { text: "契約上の抗弁は第三者にも対抗できるから", correct: true },
        { text: "抗弁はAにだけ主張できるから", correct: false },
        { text: "第三者には対抗できないから", correct: false },
      ],
      explanation:
        "その通り(539条)。",
    },
    {
      segments: [
        "Cの権利は、",
        "AとBの契約が成立した時に当然に発生する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "Cが意思を表示した時に発生するから", correct: true },
        { text: "契約と同時に発生するから", correct: false },
        { text: "給付の時に発生するから", correct: false },
      ],
      explanation:
        "誤り。Cが債務者Bに利益を受ける意思を表示した時に発生します(537条3項)。",
    },
  ],
};
