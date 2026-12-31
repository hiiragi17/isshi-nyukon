import type { Question } from "@/types";

/** q551 混同の例外(後順位の権利と占有権)(民法179条・520条)。Issue #1196 */
export const kondou3: Question = {
  id: "q551",
  topicId: "q179",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q551 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "混同の例外(後順位の権利と占有権)",
  law: "民法179条・520条",
  scenario:
    "物権や債権の混同に関して、次の記述を判定せよ。",
  lesson: [
    "物権の混同。所有権と他の物権が同じ人に帰属すると他の物権は消滅するが、その物や権利が第三者の権利の目的であるときは消滅しない(179条1項・2項)。占有権には適用しない(3項)。",
    "債権の混同。債権と債務が同じ人に帰属すると債権は消滅するが、第三者の権利の目的であるときは消滅しない(520条)。",
  ],
  choices: [
    {
      segments: [
        "甲土地にBの1番抵当権とCの2番抵当権が設定されている場合、Bが甲土地の所有権を取得しても、Bの1番抵当権は消滅しない。",
      ],
      correct: true,
      reasons: [
        { text: "甲土地が、第三者Cの権利の目的だから", correct: true },
        { text: "抵当権は、混同で消滅しないから", correct: false },
        { text: "1番抵当権は、常に消滅しないから", correct: false },
      ],
      explanation:
        "その通り(179条1項ただし書)。",
    },
    {
      segments: [
        "甲土地の地上権者Bが甲土地の所有権を取得した場合、甲土地にも地上権にも第三者の権利がないときは、地上権は消滅する。",
      ],
      correct: true,
      reasons: [
        { text: "所有権と他の物権が同じ人に帰属したから", correct: true },
        { text: "地上権は、混同で消滅しないから", correct: false },
        { text: "登記を抹消しなければ、消滅しないから", correct: false },
      ],
      explanation:
        "その通り(179条1項本文)。",
    },
    {
      segments: [
        "甲土地を賃借して占有しているBが甲土地の所有権を取得したときは、",
        "Bの占有権は、混同によって消滅する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "占有権には、混同の規定が適用されないから", correct: true },
        { text: "占有権は、物権ではなく債権だから", correct: false },
        { text: "賃借人は、所有権を取得できないから", correct: false },
      ],
      explanation:
        "誤り。混同の規定は、占有権には適用されません(179条3項)。",
    },
    {
      segments: [
        "債権と債務が同一人に帰属しても、その債権が第三者の権利の目的であるときは、その債権は消滅しない。",
      ],
      correct: true,
      reasons: [
        { text: "第三者の権利を害さないようにするから", correct: true },
        { text: "債権は、混同で消滅することがないから", correct: false },
        { text: "第三者の承諾があれば、消滅するから", correct: false },
      ],
      explanation:
        "その通り(520条ただし書)。",
    },
  ],
};
