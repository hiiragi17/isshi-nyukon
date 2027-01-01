import type { Question } from "@/types";

/** q713 開発審査会と建築審査会(都市計画法50条・建築基準法94条・95条)。Issue #1302 */
export const shinsaSeikyuu5: Question = {
  id: "q713",
  topicId: "q289",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q713 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000201_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "建築基準法の版の施行日は法令基準日(2026-04-01)と一致する。都市計画法は版の施行日(2025-06-04)が基準日と一致しないため、e-Gov 法令API v2 に asof=2026-04-01 を指定して取得した版で照合した(checked)。revisionId は建築基準法の版。都市計画法の版は 343AC0000000100_20250604_507AC0000000051。",
  },
  category: "法令上の制限",
  topic: "開発審査会と建築審査会",
  law: "都市計画法50条・建築基準法94条・95条",
  scenario:
    "開発審査会と建築審査会への審査請求に関して判定せよ。",
  lesson: [
    "建築審査会の裁決は1か月以内(建基法94条2項)。開発審査会の裁決は2か月以内(都計法50条2項)。",
    "どちらも裁決の前に、公開の口頭審査・審理をする(却下する場合を除く)。",
  ],
  choices: [
    {
      segments: [
        "建築主事等の処分についての審査請求がされた場合、建築審査会は、不備の補正を命じたときを除き、審査請求がされた日から1か月以内に裁決をしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "建築審査会の裁決の期限は1か月だから", correct: true },
        { text: "建築審査会の期限は2か月だから", correct: false },
        { text: "裁決に期限はないから", correct: false },
      ],
      explanation:
        "建築審査会の裁決は1か月以内です。根拠: 建築基準法94条2項",
    },
    {
      segments: [
        "開発許可の処分についての審査請求がされた場合、開発審査会は、不備の補正を命じたときを除き、審査請求がされた日から2か月以内に裁決をしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "開発審査会の裁決の期限は2か月だから", correct: true },
        { text: "開発審査会の期限は1か月だから", correct: false },
        { text: "裁決に期限はないから", correct: false },
      ],
      explanation:
        "開発審査会の裁決は2か月以内です。根拠: 都市計画法50条2項",
    },
    {
      segments: [
        "建築審査会の裁決に不服がある者は、国土交通大臣に対して再審査請求をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "建築基準法に再審査請求の規定があるから", correct: true },
        { text: "建築審査会の裁決は争えないから", correct: false },
        { text: "再審査請求は知事にするから", correct: false },
      ],
      explanation:
        "建築審査会の裁決には、大臣への再審査請求ができます。根拠: 建築基準法95条",
    },
    {
      segments: [
        "開発審査会は、審査請求を却下する場合を除き、裁決の前に、",
        "書面だけで審理すれば足り、口頭審理を開く必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "公開の口頭審理が必要だから", correct: true },
        { text: "審理は書面が原則だから", correct: false },
        { text: "請求人が求めたときだけ開くから", correct: false },
      ],
      explanation:
        "関係人の出頭を求めて、公開の口頭審理を行います。根拠: 都市計画法50条3項",
    },
  ],
};
