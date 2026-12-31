import type { Question } from "@/types";

/** q495 不当利得・事務管理(利息・費用・期限前弁済)(民法701条・702条・704条・706条)。Issue #1096 */
export const futouRitoku4: Question = {
  id: "q495",
  topicId: "q143",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q495 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "不当利得・事務管理(利息・費用・期限前弁済)",
  law: "民法701条・702条・704条・706条",
  scenario:
    "不当利得と事務管理について、次の記述を判定せよ。",
  lesson: [
    "悪意の受益者と期限前の弁済。悪意の受益者は、利益に利息を付けて返し、なお損害があれば賠償する(704条)。期限前と知らずに錯誤で弁済した場合、債権者は、これによって得た利益を返す(706条ただし書)。",
    "事務管理の管理者。受任者の報告などの規定が準用される(701条)。本人のために有益な債務を負担したときは、本人に代わりの弁済を求められる(702条2項)。",
  ],
  choices: [
    {
      segments: [
        "悪意の受益者は、その受けた利益に利息を付して返還しなければならず、なお損害があるときは、その賠償の責任を負う。",
      ],
      correct: true,
      reasons: [
        { text: "悪意の受益者は、利息と損害まで負担するから", correct: true },
        { text: "悪意でも、残っている利益だけを返せばよいから", correct: false },
        { text: "悪意の受益者は、利息だけを払えばよいから", correct: false },
      ],
      explanation:
        "その通り(704条)。",
    },
    {
      segments: [
        "管理者は、本人から事務管理の状況の報告を求められても、",
        "報告する義務を負わない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "受任者の報告義務の規定が、準用されるから", correct: true },
        { text: "事務管理は契約ではないので、何の義務もないから", correct: false },
        { text: "報告は、本人が費用を払った後だけだから", correct: false },
      ],
      explanation:
        "誤り。報告しなければなりません(701条・645条)。",
    },
    {
      segments: [
        "管理者が本人のために有益な債務を負担した場合でも、管理者は、本人に対し、",
        "その債務を自己に代わって弁済するよう請求することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "受任者の代弁済の請求の規定が、準用されるから", correct: true },
        { text: "管理者が負担した債務は、管理者だけの責任だから", correct: false },
        { text: "請求できるのは、支出した現金だけだから", correct: false },
      ],
      explanation:
        "誤り。弁済を請求できます(702条2項・650条2項)。",
    },
    {
      segments: [
        "債務者が錯誤によって弁済期にない債務の弁済をした場合でも、債権者は、",
        "これによって得た利益を返還する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "錯誤による期限前弁済では、得た利益を返す必要があるから", correct: true },
        { text: "期限前の弁済は、すべて無効になるから", correct: false },
        { text: "債権者は、給付の全部を常に返すから", correct: false },
      ],
      explanation:
        "誤り。利益は返さなければなりません(706条ただし書)。",
    },
  ],
};
