import type { Question } from "@/types";

/** q426 宅建業者名簿と変更の届出(宅建業法8条・9条・10条)。Issue #848 */
export const gyoushaMeibo4: Question = {
  id: "q426",
  topicId: "q74",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「true にしてレビューを通ったらマージまで進めてよい」(別セッションから中継)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q426 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "宅建業者名簿と変更の届出",
  law: "宅建業法8条・9条・10条",
  scenario:
    "宅地建物取引業者名簿に関する次の記述を、宅地建物取引業法に基づいて判定せよ。",
  lesson: [
    "名簿の登載事項。免許証番号と免許の年月日、商号、役員などの氏名、事務所の名称と所在地など(8条2項)。",
    "届出と閲覧。商号などの変更は30日以内に届け出る(9条)。名簿は一般の閲覧に供される(10条)。",
  ],
  choices: [
    {
      segments: [
        "国土交通大臣又は都道府県知事は、国土交通省令の定めるところにより、宅地建物取引業者名簿を一般の閲覧に供しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "名簿は、一般の閲覧の対象だから", correct: true },
        { text: "閲覧できるのは、利害関係人だけだから", correct: false },
        { text: "名簿は、行政の内部資料だから", correct: false },
      ],
      explanation:
        "その通り(10条)。",
    },
    {
      segments: [
        "宅地建物取引業者名簿には、",
        "免許証番号は登載されるが、免許の年月日は登載されない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "免許の年月日も、登載事項だから", correct: true },
        { text: "免許証番号は、登載事項ではないから", correct: false },
        { text: "名簿に載るのは、商号と所在地だけだから", correct: false },
      ],
      explanation:
        "誤り。年月日も登載されます(8条2項1号)。",
    },
    {
      segments: [
        "宅地建物取引業者は、商号に変更があった場合、",
        "届出をする必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "商号の変更は、30日以内の届出が必要だから", correct: true },
        { text: "商号は、免許の更新の時に届け出れば足りるから", correct: false },
        { text: "商号は、名簿の登載事項ではないから", correct: false },
      ],
      explanation:
        "誤り。30日以内に届け出ます(9条)。",
    },
    {
      segments: [
        "宅地建物取引業者は、事務所の所在地に変更があった場合、",
        "2週間以内に届け出なければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "届出の期限は、30日以内だから", correct: true },
        { text: "届出の期限は、60日以内だから", correct: false },
        { text: "所在地の変更は、事前の届出が必要だから", correct: false },
      ],
      explanation:
        "誤り。30日以内です(9条)。",
    },
  ],
};
