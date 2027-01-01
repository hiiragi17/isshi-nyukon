import type { Question } from "@/types";

/** q767 開発審査会と建築審査会(建築基準法94条、都市計画法50条・51条)。Issue #1408 */
export const shinsaSeikyuu6: Question = {
  id: "q767",
  topicId: "q289",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「問題の続きも進めて」(2027-01-01。別のセッションに書かれ、このセッションに伝えられた指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q767 参照",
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
  law: "建築基準法94条、都市計画法50条・51条",
  scenario:
    "開発許可と建築確認の不服申立てに関して判定せよ。",
  lesson: [
    "建築基準法令の処分の審査請求は建築審査会(94条)、開発許可などは開発審査会(都市計画法50条)。鉱業などとの調整の不服は公害等調整委員会(51条)。",
  ],
  choices: [
    {
      segments: [
        "指定確認検査機関の処分についての審査請求は、その建築物の確認の権限を有する建築主事等が置かれた市町村又は都道府県の建築審査会にする。",
      ],
      correct: true,
      reasons: [
        { text: "確認の権限のある自治体の建築審査会にするから", correct: true },
        { text: "国土交通大臣にするから", correct: false },
        { text: "指定をした大臣の審査会にするから", correct: false },
      ],
      explanation:
        "機関の処分でも、審査請求先は建築審査会です。根拠: 建築基準法94条1項",
    },
    {
      segments: [
        "指定構造計算適合性判定機関の処分についての審査請求は、その判定を行わせた都道府県知事が統括する都道府県の建築審査会にする。",
      ],
      correct: true,
      reasons: [
        { text: "判定を行わせた知事の都道府県の審査会にするから", correct: true },
        { text: "市町村の建築審査会にするから", correct: false },
        { text: "開発審査会にするから", correct: false },
      ],
      explanation:
        "判定を行わせた知事の都道府県の建築審査会にします。根拠: 建築基準法94条1項",
    },
    {
      segments: [
        "開発許可の不服の理由が鉱業などとの調整に関するものであるときは、公害等調整委員会に裁定を申請できるが、審査請求はできない。",
      ],
      correct: true,
      reasons: [
        { text: "鉱業などとの調整は裁定の手続によるから", correct: true },
        { text: "裁定と審査請求の両方ができるから", correct: false },
        { text: "開発審査会にしか申し立てられないから", correct: false },
      ],
      explanation:
        "この場合は裁定の申請をし、審査請求はできません。根拠: 都市計画法51条1項",
    },
    {
      segments: [
        "建築審査会が審査請求の裁決をするための口頭審査は、",
        "非公開で行うことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "口頭審査は公開で行うから", correct: true },
        { text: "当事者が望めば非公開にできるから", correct: false },
        { text: "書面の審理で足りるから", correct: false },
      ],
      explanation:
        "口頭審査は公開で行います(却下する場合を除き、裁決の前に必要です)。根拠: 建築基準法94条3項",
    },
  ],
};
