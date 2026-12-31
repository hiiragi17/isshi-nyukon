import type { Question } from "@/types";

/** q619 抵当権消滅請求と抵当地上の建物(民法379条・381条・383条・386条・389条)。Issue #1196 */
export const teitouken5: Question = {
  id: "q619",
  topicId: "q19",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q619 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "抵当権消滅請求と抵当地上の建物",
  law: "民法379条・381条・383条・386条・389条",
  scenario:
    "抵当不動産の第三取得者と抵当権者の関係に関して、次の記述を判定せよ。",
  lesson: [
    "消滅請求。抵当不動産の第三取得者は、383条の書面を送って抵当権消滅請求ができる(379条・383条)。停止条件付取得者は、成否未定の間はできない(381条)。",
    "建物の一括競売。抵当権の設定後に建物が建てられたときは、抵当権者は土地とともに競売できる。優先権は土地の代価のみ。建物所有者が占有権原を抵当権者に対抗できるときは適用しない(389条)。",
  ],
  choices: [
    {
      segments: [
        "抵当不動産の停止条件付第三取得者は、その停止条件の成否が未定である間は、抵当権消滅請求をすることができない。",
      ],
      correct: true,
      reasons: [
        { text: "条件の成否が未定なら請求できないから", correct: true },
        { text: "条件付でも請求できるから", correct: false },
        { text: "第三取得者でないから一切できないから", correct: false },
      ],
      explanation:
        "その通り(381条)。",
    },
    {
      segments: [
        "抵当権設定後に抵当地に建物が築造され、抵当権者が土地とともに建物を競売した場合、抵当権者は、",
        "建物の代価についても、優先して弁済を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "優先権は土地の代価だけだから", correct: true },
        { text: "建物も抵当権の目的だから", correct: false },
        { text: "建物の分も按分で優先するから", correct: false },
      ],
      explanation:
        "誤り。優先権は土地の代価についてのみ行使できます(389条1項ただし書)。",
    },
    {
      segments: [
        "抵当不動産の第三取得者が抵当権消滅請求をする場合、",
        "登記をした債権者のうち第一順位の者だけに、所定の書面を送付すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "登記をした各債権者に送付するから", correct: true },
        { text: "先順位者だけでよいから", correct: false },
        { text: "債務者に送るから", correct: false },
      ],
      explanation:
        "誤り。登記をした各債権者に書面を送付します(383条)。",
    },
    {
      segments: [
        "登記をしたすべての債権者が、第三取得者の提供した代価を承諾した場合、",
        "第三取得者が代価を払い渡さず供託もしなくても、抵当権は消滅する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "払渡し又は供託が必要だから", correct: true },
        { text: "承諾だけで消えるから", correct: false },
        { text: "登記を抹消すれば消えるから", correct: false },
      ],
      explanation:
        "誤り。承諾を得た代価を払い渡し又は供託した時に消滅します(386条)。",
    },
  ],
};
