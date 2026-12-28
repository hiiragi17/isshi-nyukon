import type { Question } from "@/types";

/** q306 詐欺・強迫による取消し(○3つ) */
export const sagiKyouhaku2: Question = {
  id: "q306",
  topicId: "q2",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #922)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにしていい」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q306",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "詐欺・強迫と第三者",
  law: "民法96条・120条",
  scenario: "詐欺又は強迫による意思表示に関する次の記述を判定せよ。",
  lesson: [
    "詐欺や強迫による意思表示は、取り消せる。",
    "第三者が詐欺をしたときは、相手方が知り、又は知ることができたときに限り取り消せる。第三者の強迫には、この限定がない。",
    "詐欺の取消しは、善意でかつ過失がない第三者に対抗できない。強迫にはこの定めがない。",
    "取り消せるのは、本人、代理人、承継人に限られる。",
  ],
  choices: [
    {
      segments: [
        "相手方に対する意思表示について第三者が詐欺を行った場合には、",
        "相手方がその事実を知り、又は知ることができたときに限り、その意思表示を取り消すことができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "第三者の詐欺は、相手方が知り又は知ることができたときに限り取り消せるから",
          correct: true,
        },
        {
          text: "第三者の詐欺は、相手方の事情にかかわらず取り消せるから",
          correct: false,
        },
        {
          text: "第三者の詐欺では、取消しは一切できないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(96条2項)。",
    },
    {
      segments: [
        "詐欺による意思表示の取消しは、",
        "善意でかつ過失がない第三者に対抗することができない。",
      ],
      correct: true,
      reasons: [
        {
          text: "詐欺の取消しは、善意無過失の第三者に対抗できないと定められているから",
          correct: true,
        },
        {
          text: "詐欺の取消しは、すべての第三者に対抗できるから",
          correct: false,
        },
        {
          text: "詐欺の取消しは、悪意の第三者にも対抗できないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(96条3項)。",
    },
    {
      segments: [
        "詐欺又は強迫によって取り消すことができる行為は、",
        "瑕疵ある意思表示をした者又はその代理人若しくは承継人に限り、取り消すことができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "取消権者は、本人とその代理人・承継人に限られるから",
          correct: true,
        },
        {
          text: "詐欺をした相手方も、取り消すことができるから",
          correct: false,
        },
        {
          text: "利害関係のある者なら、だれでも取り消すことができるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(120条2項)。",
    },
    {
      segments: [
        "相手方に対する意思表示について第三者が強迫を行った場合には、",
        "相手方がその事実を知り、又は知ることができたときに限り、その意思表示を取り消すことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "相手方の知・不知による限定は、第三者の詐欺の定めで、強迫にはないから",
          correct: true,
        },
        {
          text: "第三者の強迫も、第三者の詐欺と同じ扱いだから",
          correct: false,
        },
        {
          text: "第三者の強迫による意思表示は、取り消せないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。強迫は、相手方が知らなくても取り消せます(96条1項・2項)。",
    },
  ],
};
