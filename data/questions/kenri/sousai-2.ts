import type { Question } from "@/types";

/** q316 相殺の要件と禁止・制限(○1つ) */
export const sousai2: Question = {
  id: "q316",
  topicId: "q278",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #934)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにしていい」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q316",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "相殺",
  law: "民法505条・508条・511条",
  scenario: "AとBは、互いに金銭債権を持っている。次の記述を判定せよ。",
  lesson: [
    "相殺は、互いに同種の債務があり、双方が弁済期にあるときにできる(505条1項の原則)。",
    "相殺を禁止・制限する意思表示は、悪意又は重大な過失のある第三者にだけ対抗できる。",
    "時効で消滅した債権でも、消滅前に相殺に適していれば相殺できる。",
    "差押え後に取得した債権でも、差押え前の原因によるものは、原則として相殺を対抗できる。",
  ],
  choices: [
    {
      segments: [
        "当事者が相殺を禁止する意思表示をした場合、その意思表示は、第三者がこれを知り、",
        "又は重大な過失によって知らなかったときに限り、その第三者に対抗することができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "禁止の意思表示は、悪意か重過失の第三者にだけ対抗できるから",
          correct: true,
        },
        {
          text: "禁止の意思表示は、善意の第三者にも常に対抗できるから",
          correct: false,
        },
        {
          text: "相殺を禁止する意思表示は、無効だから",
          correct: false,
        },
      ],
      explanation:
        "その通り(505条2項)。",
    },
    {
      segments: [
        "Bの債権が差し押さえられた場合、Aが差押え後に取得した債権は、差押え前の原因に基づくものであっても、",
        "Aは、その債権による相殺を差押債権者に対抗することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "差押え前の原因に基づく債権なら、原則として相殺を対抗できるから",
          correct: true,
        },
        {
          text: "差押え後に取得した債権は、どれも相殺に使えないから",
          correct: false,
        },
        {
          text: "差し押さえられた債権は、いつでも相殺できないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。原則として対抗できます(511条2項)。",
    },
    {
      segments: [
        "Aの債権の弁済期が到来していない場合であっても、",
        "Aは、その債権を自働債権として、Bに対して当然に相殺をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "相殺するには、原則として双方の債務が弁済期にあることが必要だから",
          correct: true,
        },
        {
          text: "弁済期に関係なく、いつでも相殺できるから",
          correct: false,
        },
        {
          text: "相殺には、相手方の承諾が常に必要だから",
          correct: false,
        },
      ],
      explanation:
        "誤り。相手の期限の利益を奪えません(505条1項)。",
    },
    {
      segments: [
        "Aの債権が時効によって消滅した場合には、消滅前にBの債権と相殺に適する状態になっていなくても、",
        "Aは、その債権を自働債権として相殺をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "消滅前に相殺に適していた場合に限り、相殺できるから",
          correct: true,
        },
        {
          text: "時効で消滅した債権は、常に相殺に使えるから",
          correct: false,
        },
        {
          text: "時効で消滅した債権は、どんな場合も相殺に使えないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。消滅前に相殺適状が必要です(508条)。",
    },
  ],
};
