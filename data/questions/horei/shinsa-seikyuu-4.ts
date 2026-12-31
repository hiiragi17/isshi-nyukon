import type { Question } from "@/types";

/** q679 開発審査会と建築審査会(都市計画法50条・建築基準法94条)。Issue #1302 */
export const shinsaSeikyuu4: Question = {
  id: "q679",
  topicId: "q289",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q679 参照",
  },
  lawVersion: {
    revisionId: "343AC0000000100_20250604_507AC0000000051",
    verifiedAgainst: "2025-06-04",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-06-04)が基準日と一致しないため checked とする。revisionId は都市計画法の版。建築基準法の版は 325AC0000000201_20260401_507AC0000000068。",
  },
  category: "法令上の制限",
  topic: "開発審査会と建築審査会",
  law: "都市計画法50条・建築基準法94条",
  scenario:
    "開発審査会と建築審査会への審査請求に関して判定せよ。",
  lesson: [
    "開発許可と監督処分は開発審査会。裁決は審査請求の日(補正を命じた場合は補正の日)から2か月以内で、公開の口頭審理をする(都市計画法50条)。",
    "建築の処分は建築審査会。裁決は1か月以内。不作為は、不作為庁などに請求することもできる(建築基準法94条)。",
  ],
  choices: [
    {
      segments: [
        "建築主事等の不作為についての審査請求は、建築審査会に代えて、当該市町村の長又は都道府県知事に対してすることもできる。",
      ],
      correct: true,
      reasons: [
        { text: "不作為は首長への審査請求も選べるから", correct: true },
        { text: "建築審査会にしかできないから", correct: false },
        { text: "国土交通大臣にしかできないから", correct: false },
      ],
      explanation:
        "建築主事等の不作為は、市町村長か知事に請求することもできます。根拠: 建築基準法94条1項",
    },
    {
      segments: [
        "都市計画法43条の許可の規定に違反した者に対する監督処分についての審査請求は、",
        "建築審査会に対してする。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "この監督処分の審査請求は開発審査会に対してするから", correct: true },
        { text: "都市計画審議会に対してするから", correct: false },
        { text: "裁判所だけが扱うから", correct: false },
      ],
      explanation:
        "43条違反の監督処分の審査請求先は、開発審査会です。根拠: 都市計画法50条1項",
    },
    {
      segments: [
        "開発許可の処分の審査請求で不備の補正を命じた場合、開発審査会は、",
        "審査請求がされた日から2か月以内に裁決をしなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "不備が補正された日から2か月以内だから", correct: true },
        { text: "審査請求の日から1か月以内だから", correct: false },
        { text: "期限の定めがなくなるから", correct: false },
      ],
      explanation:
        "補正を命じたときは、補正の日から2か月で数えます。根拠: 都市計画法50条2項",
    },
    {
      segments: [
        "開発審査会は、審査請求を却下する場合を除き、裁決の前に行う口頭審理を、",
        "非公開で行わなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "口頭審理は公開で行うから", correct: true },
        { text: "書面審理に代えるから", correct: false },
        { text: "口頭審理は行わなくてよいから", correct: false },
      ],
      explanation:
        "口頭審理は、公開で行います。根拠: 都市計画法50条3項",
    },
  ],
};
