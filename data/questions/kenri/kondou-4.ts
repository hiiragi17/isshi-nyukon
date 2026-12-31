import type { Question } from "@/types";

/** q612 混同(債権と占有権)(民法179条・520条)。Issue #1196 */
export const kondou4: Question = {
  id: "q612",
  topicId: "q179",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q612 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "混同(債権と占有権)",
  law: "民法179条・520条",
  scenario:
    "混同に関して、次の記述を判定せよ。",
  lesson: [
    "物権。同じ物の所有権と他の物権が同じ人に帰属すると、他の物権は消える。物や権利が第三者の権利の目的なら消えない(179条1項・2項)。",
    "占有権には適用されない(179条3項)。債権と債務が同じ人に帰属すると債権は消えるが、第三者の権利の目的なら消えない(520条)。",
  ],
  choices: [
    {
      segments: [
        "BがAに対して貸金債務を負っている場合に、Bが相続によりAの債権を承継したときは、その債権が第三者の権利の目的でなければ、消滅する。",
      ],
      correct: true,
      reasons: [
        { text: "債権と債務が同じ人に帰属すると消えるから", correct: true },
        { text: "債権は混同で消えないから", correct: false },
        { text: "相続では混同しないから", correct: false },
      ],
      explanation:
        "その通り(520条)。",
    },
    {
      segments: [
        "地上権を目的として抵当権が設定されている場合、地上権者が土地の所有権を取得しても、地上権は消滅しない。",
      ],
      correct: true,
      reasons: [
        { text: "地上権が第三者の権利の目的だから", correct: true },
        { text: "所有権に吸収されて消えるから", correct: false },
        { text: "抵当権も消えるから", correct: false },
      ],
      explanation:
        "その通り(179条1項ただし書)。",
    },
    {
      segments: [
        "甲土地の占有権と所有権が同じ人に帰属した場合、",
        "混同により占有権は消滅する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "占有権には混同の規定が適用されないから", correct: true },
        { text: "所有権が消えるから", correct: false },
        { text: "両方消えるから", correct: false },
      ],
      explanation:
        "誤り。占有権には混同は適用されません(179条3項)。",
    },
    {
      segments: [
        "BがAから建物を借りている場合に、BがAを単独で相続したときは、その賃料債権が第三者の権利の目的でなければ、賃料債権と賃料債務は混同により消滅する。",
      ],
      correct: true,
      reasons: [
        { text: "債権と債務が同じ人に帰属するから", correct: true },
        { text: "賃料は混同しないから", correct: false },
        { text: "相続では債務だけ残るから", correct: false },
      ],
      explanation:
        "その通り(520条)。",
    },
  ],
};
