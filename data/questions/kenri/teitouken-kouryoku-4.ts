import type { Question } from "@/types";

/** q541 抵当権の順位と処分(民法373条・374条・376条)。Issue #1096 */
export const teitoukenKouryoku4: Question = {
  id: "q541",
  topicId: "q276",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q541 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "抵当権の順位と処分",
  law: "民法373条・374条・376条",
  scenario:
    "同一の不動産に数個の抵当権が設定された場合などについて、次の記述を判定せよ。",
  lesson: [
    "順位。抵当権の順位は、登記の前後による(373条)。順位の変更は各抵当権者の合意。利害関係者の承諾が必要で、登記をしなければ効力がない(374条)。",
    "処分。数人のために抵当権の処分をしたときは、その利益を受ける者の順位は、付記の登記の前後による(376条2項)。",
  ],
  choices: [
    {
      segments: [
        "同一の不動産について数個の抵当権が設定されたときは、その抵当権の順位は、登記の前後による。",
      ],
      correct: true,
      reasons: [
        { text: "順位は登記の前後で決まるから", correct: true },
        { text: "契約の前後で決まるから", correct: false },
        { text: "債権額の多い順だから", correct: false },
      ],
      explanation:
        "その通り(373条)。",
    },
    {
      segments: [
        "抵当権の順位の変更は、その登記をしなければ、効力を生じない。",
      ],
      correct: true,
      reasons: [
        { text: "順位変更は登記が効力要件だから", correct: true },
        { text: "合意だけで効力が生じるから", correct: false },
        { text: "登記は対抗要件にすぎないから", correct: false },
      ],
      explanation:
        "その通り(374条2項)。",
    },
    {
      segments: [
        "抵当権者が数人のために抵当権の処分をしたときは、その処分の利益を受ける者の権利の順位は、抵当権の登記にした付記の前後による。",
      ],
      correct: true,
      reasons: [
        { text: "付記の登記の前後で決まるから", correct: true },
        { text: "処分の契約の前後で決まるから", correct: false },
        { text: "債権の発生の前後で決まるから", correct: false },
      ],
      explanation:
        "その通り(376条2項)。",
    },
    {
      segments: [
        "抵当権の順位は各抵当権者の合意で変更することができるが、利害関係を有する者があるときでも、",
        "その者の承諾を得る必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "利害関係者の承諾が必要だから", correct: true },
        { text: "合意した当事者だけで足りるから", correct: false },
        { text: "裁判所の許可で足りるから", correct: false },
      ],
      explanation:
        "誤り。利害関係を有する者の承諾が必要です(374条1項ただし書)。",
    },
  ],
};
