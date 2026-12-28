import type { Question } from "@/types";

/** q265 時効の援用・利益の放棄と完成猶予(○3つ) */
export const shoumetsuJikou2: Question = {
  id: "q265",
  topicId: "q44",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #873)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「True にして」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q265",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "消滅時効",
  law: "民法145条・146条・150条・151条",
  scenario: "時効の援用と完成猶予に関する次の記述を判定せよ。",
  lesson: [
    "時効は、当事者が援用しなければ、裁判所はこれによって裁判できない。",
    "時効の利益は、時効が完成する前に放棄することはできない。",
    "催告から6か月は時効が完成しない。ただし、催告を繰り返しても延びない。",
    "権利についての協議を行う合意は、書面や電磁的記録でする。",
  ],
  choices: [
    {
      segments: [
        "消滅時効は、保証人など権利の消滅について正当な利益を有する者も、",
        "援用することができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "消滅時効の当事者には、正当な利益を持つ者も含まれるから",
          correct: true,
        },
        {
          text: "援用できるのは、債務者本人だけだから",
          correct: false,
        },
        {
          text: "援用は、裁判所が職権で行うものだから",
          correct: false,
        },
      ],
      explanation:
        "その通り。保証人や物上保証人も援用できます(145条)。",
    },
    {
      segments: [
        "時効の利益は、",
        "あらかじめ放棄することができない。",
      ],
      correct: true,
      reasons: [
        {
          text: "時効の完成前の放棄は、認められないから",
          correct: true,
        },
        {
          text: "時効の利益は、いつでも放棄できないから",
          correct: false,
        },
        {
          text: "放棄は、公正証書ですれば完成前でもできるから",
          correct: false,
        },
      ],
      explanation:
        "その通り。貸主が借主に前もって放棄させるのを防ぎます(146条)。",
    },
    {
      segments: [
        "催告による時効の完成猶予の間に、再び催告をしても、",
        "その催告には、時効の完成猶予の効力はない。",
      ],
      correct: true,
      reasons: [
        {
          text: "催告を繰り返して延ばすことは、認められていないから",
          correct: true,
        },
        {
          text: "催告は、何度でも6か月ずつ延ばせるから",
          correct: false,
        },
        {
          text: "2回目の催告で、時効が新たに進行するから",
          correct: false,
        },
      ],
      explanation:
        "その通り。延ばすには訴えの提起などが必要です(150条2項)。",
    },
    {
      segments: [
        "権利についての協議を行う旨の合意は、",
        "口頭でした場合でも、時効の完成猶予の効力がある。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "効力があるのは、書面か電磁的記録による合意だから",
          correct: true,
        },
        {
          text: "協議の合意には、どんな方式でも効力がないから",
          correct: false,
        },
        {
          text: "効力があるのは、公正証書による合意だけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。書面か電磁的記録が必要です(151条1項・4項)。",
    },
  ],
};
