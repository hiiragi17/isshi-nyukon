import type { Question } from "@/types";

/** q487 根抵当権(譲渡・極度額・債務引受)(民法398条の4・398条の5・398条の7・398条の12)。Issue #1096 */
export const neteitouken3: Question = {
  id: "q487",
  topicId: "q211",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q487 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "根抵当権(譲渡・極度額・債務引受)",
  law: "民法398条の4・398条の5・398条の7・398条の12",
  scenario:
    "AがBに対する債権を担保するため、C所有の土地に元本確定前の根抵当権を有している場合について、次の記述を判定せよ。",
  lesson: [
    "譲渡と極度額。元本の確定前は、設定者の承諾を得て根抵当権を譲り渡せる(398条の12第1項)。極度額の変更には、利害関係を有する者の承諾が要る(398条の5)。",
    "登記と債務引受。債権の範囲の変更は、確定前に登記しなければ、しなかったものとみなす(398条の4第3項)。確定前に債務の引受けがあっても、引受人の債務に根抵当権を行使できない(398条の7第2項)。",
  ],
  choices: [
    {
      segments: [
        "Aは、元本の確定前においては、Cの承諾を得て、根抵当権を譲り渡すことができる。",
      ],
      correct: true,
      reasons: [
        { text: "確定前の譲渡は、設定者の承諾があればできるから", correct: true },
        { text: "根抵当権は、元本の確定前は譲渡できないから", correct: false },
        { text: "譲渡には、Bの承諾だけがあれば足りるから", correct: false },
      ],
      explanation:
        "その通り(398条の12第1項)。",
    },
    {
      segments: [
        "根抵当権の極度額の変更は、利害関係を有する者の",
        "承諾を得なくても、AとCの合意だけですることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "極度額の変更には、利害関係者の承諾が要るから", correct: true },
        { text: "極度額は、一度定めると変更できないから", correct: false },
        { text: "極度額の変更は、債務者の承諾が要るから", correct: false },
      ],
      explanation:
        "誤り。承諾が必要です(398条の5)。",
    },
    {
      segments: [
        "根抵当権の担保すべき債権の範囲を変更した場合、元本の確定前に登記をしなくても、",
        "AとCの間では、その変更の効力が確定的に生ずる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "確定前に登記しなければ、変更はなかった扱いだから", correct: true },
        { text: "債権の範囲は、そもそも変更できないから", correct: false },
        { text: "登記は、第三者がいる場合にだけ必要だから", correct: false },
      ],
      explanation:
        "誤り。変更はなかったものとみなされます(398条の4第3項)。",
    },
    {
      segments: [
        "元本の確定前にDがBの債務を引き受けたときは、Aは、",
        "引受人Dの債務について、その根抵当権を行使することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "確定前の引受人の債務は、担保されないから", correct: true },
        { text: "債務の引受けで、元本が当然に確定するから", correct: false },
        { text: "根抵当権は、引受けがあると当然に消滅するから", correct: false },
      ],
      explanation:
        "誤り。行使できません(398条の7第2項)。",
    },
  ],
};
