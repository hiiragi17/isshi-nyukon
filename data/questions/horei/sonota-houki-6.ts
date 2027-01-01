import type { Question } from "@/types";

/** q768 その他の法令上の制限(許可権者など)(道路法91条、海岸法8条、都市緑地法14条、森林法10条の2)。Issue #1408 */
export const sonotaHouki6: Question = {
  id: "q768",
  topicId: "q133",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「問題の続きも進めて」(2027-01-01。別のセッションに書かれ、このセッションに伝えられた指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q768 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000180_20251001_507AC0000000022",
    verifiedAgainst: "2025-10-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-10-01)が基準日と一致しないため checked とする。revisionId は道路法の版。海岸法の版は 331AC0000000101_20250601_504AC0000000068。 都市緑地法の版は 348AC0000000072_20250601_504AC0000000068。 森林法の版は 326AC1000000249_20260401_507AC0000000048。",
  },
  category: "法令上の制限",
  topic: "その他の法令上の制限(許可権者など)",
  law: "道路法91条、海岸法8条、都市緑地法14条、森林法10条の2",
  scenario:
    "法令上の制限の許可に関して、政令などで定める例外には当たらないものとして判定せよ。",
  lesson: [
    "区域ごとに許可権者が決まっている。道路予定区域は道路管理者、海岸保全区域は海岸管理者、特別緑地保全地区は都道府県知事等、林地開発は都道府県知事。",
  ],
  choices: [
    {
      segments: [
        "海岸保全区域内で土石を採取しようとする者は、海岸管理者の許可を受けなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "海岸保全区域の行為は海岸管理者の許可だから", correct: true },
        { text: "市町村長への届出で足りるから", correct: false },
        { text: "国土交通大臣の認可が必要だから", correct: false },
      ],
      explanation:
        "土石の採取は、海岸管理者の許可です。根拠: 海岸法8条1項1号",
    },
    {
      segments: [
        "道路の区域の決定後、供用の開始までの間、道路管理者が土地の権原を取得する前は、",
        "区域内で土地の形質を変更するのに許可は不要である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "権原の取得前でも道路管理者の許可が必要だから", correct: true },
        { text: "知事への届出で足りるから", correct: false },
        { text: "土地の所有者は自由に変更できるから", correct: false },
      ],
      explanation:
        "権原を取得する前でも、道路管理者の許可が必要です。根拠: 道路法91条1項",
    },
    {
      segments: [
        "特別緑地保全地区内で木竹の伐採をしようとする者は、",
        "市町村長に届け出れば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "都道府県知事等の許可が必要だから", correct: true },
        { text: "環境大臣の許可が必要だから", correct: false },
        { text: "何の手続もいらないから", correct: false },
      ],
      explanation:
        "木竹の伐採は、都道府県知事等の許可が必要です。根拠: 都市緑地法14条1項3号",
    },
    {
      segments: [
        "地域森林計画の対象の民有林(保安林などを除く)で政令の規模を超える開発行為は、",
        "国又は地方公共団体が行う場合でも、都道府県知事の許可が必要である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "国や地方公共団体が行う場合は許可がいらないから", correct: true },
        { text: "国は農林水産大臣の許可を受けるから", correct: false },
        { text: "面積にかかわらず届出で足りるから", correct: false },
      ],
      explanation:
        "国や地方公共団体が行う開発行為は、許可の対象外です。根拠: 森林法10条の2第1項1号",
    },
  ],
};
