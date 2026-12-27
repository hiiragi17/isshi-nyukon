import type { Question } from "@/types";

/** q289 処分への審査請求と裁決の期間(○1つ) */
export const shinsaSeikyuu: Question = {
  id: "q289",
  topicId: "q289",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #901)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「Trueにして」(別セッション経由)で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q289",
  },
  lawVersion: {
    revisionId: "343AC0000000100_20250604_507AC0000000051",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2025-06-04",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日と基準日が一致しないので checked。",
  },
  category: "法令上の制限",
  topic: "開発審査会と建築審査会",
  law: "都市計画法50条・建築基準法94条",
  scenario: "開発許可や建築確認の処分に不服がある場合について、次の記述を判定せよ。",
  lesson: [
    "開発許可などの処分や不作為の審査請求は、開発審査会にする。",
    "建築基準法令の処分や不作為の審査請求は、建築審査会にする。指定確認検査機関の処分も同じ。",
    "裁決の期限は、開発審査会は2か月以内、建築審査会は1か月以内。",
    "どちらも、裁決の前に、公開の口頭の審理(審査)をする(却下する場合を除く)。",
  ],
  choices: [
    {
      segments: [
        "都市計画法29条の開発許可の申請に対する処分についての審査請求は、",
        "開発審査会に対してする。",
      ],
      correct: true,
      reasons: [
        {
          text: "開発許可の処分への審査請求は、開発審査会だから",
          correct: true,
        },
        {
          text: "開発許可の処分への審査請求は、建築審査会だから",
          correct: false,
        },
        {
          text: "開発許可の処分は、審査請求ができないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(50条1項)。",
    },
    {
      segments: [
        "指定確認検査機関がした建築確認の処分についての審査請求は、",
        "建築審査会ではなく、裁判所にしなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "指定確認検査機関の処分も、建築審査会に審査請求するから",
          correct: true,
        },
        {
          text: "民間の機関の処分は、裁判でしか争えないから",
          correct: false,
        },
        {
          text: "建築確認は、審査請求の対象外だから",
          correct: false,
        },
      ],
      explanation:
        "誤り。建築審査会にします(94条1項)。",
    },
    {
      segments: [
        "建築審査会は、建築確認の処分についての審査請求を受けたときは、",
        "3か月以内に裁決をしなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "建築審査会の裁決は、1か月以内と定められているから",
          correct: true,
        },
        {
          text: "建築審査会の裁決は、6か月以内だから",
          correct: false,
        },
        {
          text: "裁決の期間は、定めがないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。1か月以内です(94条2項)。",
    },
    {
      segments: [
        "開発審査会は、審査請求を却下する場合でなければ、",
        "書面の審理だけで裁決をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "あらかじめ、公開の口頭審理をしなければならないから",
          correct: true,
        },
        {
          text: "審理は、いつも書面だけでするから",
          correct: false,
        },
        {
          text: "口頭審理は、非公開でするから",
          correct: false,
        },
      ],
      explanation:
        "誤り。公開の口頭審理が必要です(50条3項)。",
    },
  ],
};
