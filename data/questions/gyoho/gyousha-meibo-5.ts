import type { Question } from "@/types";

/** q527 宅建業者名簿の登載事項(宅建業法8条・9条)。Issue #1096 */
export const gyoushaMeibo5: Question = {
  id: "q527",
  topicId: "q74",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q527 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "宅建業者名簿の登載事項",
  law: "宅建業法8条・9条",
  scenario:
    "宅地建物取引業者名簿と変更の届出について、次の記述を判定せよ。",
  lesson: [
    "名簿の事項。免許証番号と免許の年月日、4条1項の一定の事項、取引一任代理の認可を受けた旨と年月日、65条の処分を受けたときは年月日と内容を登載する(8条2項)。",
    "変更の届出。4条1項1号から5号までの事項に変更があれば、30日以内に届出書を提出する(9条1項)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者名簿には、その業者が指示又は業務停止などの65条の処分を受けたことがあるときは、当該処分の年月日及び内容が登載される。",
      ],
      correct: true,
      reasons: [
        { text: "65条の処分の年月日と内容は、登載事項だから", correct: true },
        { text: "処分の記録は、名簿に残らないから", correct: false },
        { text: "登載されるのは、免許取消しだけだから", correct: false },
      ],
      explanation:
        "その通り(8条2項4号)。",
    },
    {
      segments: [
        "取引一任代理等の認可を受けた場合でも、",
        "その旨及び認可の年月日は、宅地建物取引業者名簿に登載されない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "認可の旨と年月日は、登載されるから", correct: true },
        { text: "認可は、免許と別の名簿に載るから", correct: false },
        { text: "認可を受けると、名簿が廃止されるから", correct: false },
      ],
      explanation:
        "誤り。登載されます(8条2項3号)。",
    },
    {
      segments: [
        "宅地建物取引業者名簿は、",
        "国土交通省にだけ備えられ、都道府県には備えられない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "国土交通省と都道府県の両方に備えるから", correct: true },
        { text: "名簿は、市町村に備えられるから", correct: false },
        { text: "名簿は、各業者が自分で保管するから", correct: false },
      ],
      explanation:
        "誤り。両方に備えます(8条1項)。",
    },
    {
      segments: [
        "名簿の登載事項のうち、届出が必要な事項に変更があった場合、宅地建物取引業者は、",
        "2週間以内に、届出書を提出しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "届出の期限は、30日以内だから", correct: true },
        { text: "届出は、免許の更新の時にまとめてするから", correct: false },
        { text: "届出の期限は、60日以内だから", correct: false },
      ],
      explanation:
        "誤り。30日以内です(9条1項)。",
    },
  ],
};
