import type { Question } from "@/types";

/** q444 詐欺・強迫と第三者(民法96条・122条・124条・125条)。Issue #848 */
export const sagiKyouhaku3: Question = {
  id: "q444",
  topicId: "q2",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の5問 q440〜q444 を進めてください。これまでと同じく原文を確認して verified: true にし、レビューが通ったらマージまでお願いします。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q444 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "詐欺・強迫と第三者",
  law: "民法96条・122条・124条・125条",
  scenario:
    "Aが、Bの詐欺又は強迫によってBに意思表示をした場合について、次の記述を判定せよ。",
  lesson: [
    "取消し。詐欺や強迫による意思表示は、取り消すことができる(96条1項)。取り消すことができる行為は、追認すると以後取り消せない(122条)。",
    "追認。原則として、詐欺や強迫の状況がなくなり、取消権があることを知った後でないと効力がない(124条1項)。追認できる時以後に異議なく履行などをすると、追認とみなす(125条)。",
  ],
  choices: [
    {
      segments: [
        "Aの追認は、取消しの原因となっていた状況が消滅し、かつ、取消権を有することを知った後にしなければ、その効力を生じない。",
      ],
      correct: true,
      reasons: [
        { text: "状況がなくなり、取消権を知った後の追認が必要だから", correct: true },
        { text: "追認は、いつしても効力があるから", correct: false },
        { text: "追認には、裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "その通り(124条1項)。",
    },
    {
      segments: [
        "Aが、追認をすることができる時以後に、異議をとどめないで、契約上の債務の全部を履行したときは、追認をしたものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "追認できる時以後の履行は、追認とみなすから", correct: true },
        { text: "履行をしても、追認にはならないから", correct: false },
        { text: "追認は、書面でしなければならないから", correct: false },
      ],
      explanation:
        "その通り(125条)。",
    },
    {
      segments: [
        "Aが取り消すことができる行為を有効に追認したときは、その後は、取り消すことができない。",
      ],
      correct: true,
      reasons: [
        { text: "追認した行為は、以後取り消せないから", correct: true },
        { text: "追認をしても、いつでも取り消せるから", correct: false },
        { text: "追認の効果は、相手方の同意がある場合だけだから", correct: false },
      ],
      explanation:
        "その通り(122条)。",
    },
    {
      segments: [
        "Aの強迫による意思表示は、",
        "取り消すまでもなく、当然に無効である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "強迫は、取り消すことができるものだから", correct: true },
        { text: "強迫による意思表示は、常に有効だから", correct: false },
        { text: "無効となるのは、詐欺の場合だけだから", correct: false },
      ],
      explanation:
        "誤り。取り消すことができます(96条1項)。",
    },
  ],
};
