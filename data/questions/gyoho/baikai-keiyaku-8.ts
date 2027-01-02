import type { Question } from "@/types";

/** q832 媒介契約(一般・専任・専属専任)(宅建業法34条の2第5項・第7項・施行規則15条の11・15条の13)。Issue #1516 */
export const baikaiKeiyaku8: Question = {
  id: "q832",
  topicId: "q14",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q832 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は宅地建物取引業法の版。宅地建物取引業法施行規則の版は 332M50004000012_20260401_507M60000802002。",
  },
  category: "宅建業法",
  topic: "媒介契約(一般・専任・専属専任)",
  law: "宅建業法34条の2第5項・第7項・施行規則15条の11・15条の13",
  scenario:
    "宅地建物取引業者Aが、Bから宅地の売却について専任媒介契約の依頼を受けた場合の指定流通機構への登録に関して判定せよ。",
  lesson: [
    "登録するのは所在・規模・形質・価額のほか、法令に基づく主な制限、申込みの受付状況など。成約したら登録番号・取引価格・成立年月日を通知する(34条の2、規則15条の11・15条の13)。",
  ],
  choices: [
    {
      segments: [
        "Aが指定流通機構に登録する事項には、当該宅地に係る都市計画法その他の法令に基づく制限で主要なものが含まれる。",
      ],
      correct: true,
      reasons: [
        { text: "法令に基づく主な制限は登録事項だから", correct: true },
        { text: "法令の制限は重要事項説明だけの事項だから", correct: false },
        { text: "登録するのは価格と所在だけだから", correct: false },
      ],
      explanation:
        "主な法令上の制限も登録します。根拠: 34条の2第5項・規則15条の11第1号",
    },
    {
      segments: [
        "登録した宅地の売買契約が成立したときは、Aは、登録番号、取引価格及び契約の成立した年月日を、指定流通機構に通知しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "成約の通知事項はこの三つだから", correct: true },
        { text: "通知するのは登録番号だけでよいから", correct: false },
        { text: "通知するのは買主の氏名と住所だから", correct: false },
      ],
      explanation:
        "成約したら、登録番号、取引価格、成立した日を通知します。根拠: 34条の2第7項・規則15条の13",
    },
    {
      segments: [
        "Aは、指定流通機構に、",
        "依頼者であるBの氏名及び住所を登録しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "依頼者の氏名や住所は登録事項ではないから", correct: true },
        { text: "氏名は必要だが住所は不要だから", correct: false },
        { text: "住所は必要だが氏名は不要だから", correct: false },
      ],
      explanation:
        "依頼者の氏名や住所は、登録する事項に入っていません。根拠: 34条の2第5項・規則15条の11",
    },
    {
      segments: [
        "締結した媒介契約が専属専任媒介契約である場合には、Aは、その旨も指定流通機構に登録しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "専属専任である旨は登録事項だから", correct: true },
        { text: "専属専任は登録そのものが不要だから", correct: false },
        { text: "専属専任の旨は書面だけに書けばよいから", correct: false },
      ],
      explanation:
        "専属専任のときは、そのことも登録します。根拠: 規則15条の11第4号",
    },
  ],
};
