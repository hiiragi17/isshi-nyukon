import type { Question } from "@/types";

/** q571 保証の成立と個人根保証(書面・極度額)(民法446条・450条・465条の2)。Issue #1196 */
export const hoshou5: Question = {
  id: "q571",
  topicId: "q42",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q571 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "保証の成立と個人根保証(書面・極度額)",
  law: "民法446条・450条・465条の2",
  scenario:
    "保証契約に関して、次の記述を判定せよ。",
  lesson: [
    "成立。保証契約は書面でしなければ効力を生じない。内容を記録した電磁的記録も書面とみなす(446条2項・3項)。",
    "個人根保証。法人でない者がする根保証は、極度額を定めなければ効力を生じない(465条の2第2項)。債務者が保証人を立てる義務を負う場合、保証人は行為能力者で弁済の資力が必要(450条1項)。",
  ],
  choices: [
    {
      segments: [
        "保証契約がその内容を記録した電磁的記録によってされたときは、書面によってされたものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "電磁的記録は、書面とみなされるから", correct: true },
        { text: "必ず紙の書面が必要だから", correct: false },
        { text: "口頭の合意で足りるから", correct: false },
      ],
      explanation:
        "その通り(446条3項)。",
    },
    {
      segments: [
        "保証人が法人でない根保証契約は、極度額を定めなければ、効力を生じない。",
      ],
      correct: true,
      reasons: [
        { text: "個人根保証は、極度額の定めが必要だから", correct: true },
        { text: "極度額は任意だから", correct: false },
        { text: "法人の根保証だけに必要だから", correct: false },
      ],
      explanation:
        "その通り(465条の2第2項)。",
    },
    {
      segments: [
        "債務者が保証人を立てる義務を負う場合、その保証人は、行為能力者であり、かつ、弁済をする資力を有する者でなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "行為能力と資力の両方が要件だから", correct: true },
        { text: "資力だけあれば足りるから", correct: false },
        { text: "誰でも保証人にできるから", correct: false },
      ],
      explanation:
        "その通り(450条1項)。",
    },
    {
      segments: [
        "債権者が保証人を指名した場合でも、",
        "その保証人が弁済の資力を欠くに至れば、債権者は、資力のある者に代えるよう請求することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "債権者が指名した場合、この規定は適用されないから", correct: true },
        { text: "常に代えることを請求できるから", correct: false },
        { text: "保証人は一切代えられないから", correct: false },
      ],
      explanation:
        "誤り。債権者の指名した保証人には、この要件や交代の規定は適用されません(450条3項)。",
    },
  ],
};
