import type { Question } from "@/types";

/** q399 開発審査会と建築審査会(都市計画法50条・建築基準法94条)。Issue #848 */
export const shinsaSeikyuu2: Question = {
  id: "q399",
  topicId: "q289",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」(別セッション経由)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q399 参照",
  },
  lawVersion: {
    revisionId: "343AC0000000100_20250604_507AC0000000051",
    verifiedAgainst: "2025-06-04",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 を asof=2026-04-01 で取得した版で照合した(基準日時点の内容)。revisionId は都市計画法の版。建築基準法の版は 325AC0000000201_20260401_507AC0000000068。",
  },
  category: "法令上の制限",
  topic: "開発審査会と建築審査会",
  law: "都市計画法50条・建築基準法94条",
  scenario:
    "開発許可や建築確認などの処分に不服がある場合について、次の記述を判定せよ。",
  lesson: [
    "審査請求先。開発許可などの処分は開発審査会(都計法50条1項)。建築基準法令の処分は建築審査会(建基法94条1項)。開発許可などの不作為は、知事にすることもできる。",
    "裁決と審理。裁決は、開発審査会は2か月以内、建築審査会は1か月以内。どちらも、却下する場合を除き、裁決の前に公開の口頭の審理(審査)をする(50条2項・3項、94条2項・3項)。",
  ],
  choices: [
    {
      segments: [
        "開発審査会は、開発許可の処分についての審査請求がされた場合、不備の補正を命じたときを除き、審査請求がされた日から2か月以内に裁決をしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "開発審査会の裁決は、2か月以内だから", correct: true },
        { text: "開発審査会の裁決は、1か月以内だから", correct: false },
        { text: "裁決の期限は、定められていないから", correct: false },
      ],
      explanation:
        "その通り(都市計画法50条2項)。",
    },
    {
      segments: [
        "建築審査会は、審査請求を却下する場合を除き、裁決の前に、公開による口頭審査を行わなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "却下する場合を除き、公開の口頭審査が必要だから", correct: true },
        { text: "建築審査会の審査は、非公開の書面審理だから", correct: false },
        { text: "口頭審査は、請求人が求めた場合だけだから", correct: false },
      ],
      explanation:
        "その通り(建築基準法94条3項)。",
    },
    {
      segments: [
        "開発許可の申請に対する不作為についての審査請求は、開発審査会に代えて、その不作為に係る都道府県知事に対してすることもできる。",
      ],
      correct: true,
      reasons: [
        { text: "不作為は、知事にも審査請求できるから", correct: true },
        { text: "不作為は、審査請求の対象にならないから", correct: false },
        { text: "不作為は、建築審査会に請求するから", correct: false },
      ],
      explanation:
        "その通り(都市計画法50条1項)。",
    },
    {
      segments: [
        "特定行政庁がした建築基準法令の規定による処分についての審査請求は、",
        "開発審査会に対してする。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "建築基準法令の処分は、建築審査会に請求するから", correct: true },
        { text: "建築基準法令の処分は、国土交通大臣に請求するから", correct: false },
        { text: "建築基準法令の処分は、裁判でしか争えないから", correct: false },
      ],
      explanation:
        "誤り。建築審査会にします(建築基準法94条1項)。",
    },
  ],
};
