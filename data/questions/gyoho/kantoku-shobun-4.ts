import type { Question } from "@/types";

/** q508 監督処分(所在不明・条件違反・通知)(宅建業法66条・67条・70条)。Issue #1096 */
export const kantokuShobun4: Question = {
  id: "q508",
  topicId: "q34",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q508 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "監督処分(所在不明・条件違反・通知)",
  law: "宅建業法66条・67条・70条",
  scenario:
    "宅地建物取引業者に対する監督処分について、次の記述を判定せよ。",
  lesson: [
    "所在不明と条件違反。事務所の所在地や業者の所在を確知できないときは、公告の日から30日を経過しても申出がなければ、免許を取り消せる(67条1項)。免許の条件に違反したときは、取り消すことができる(66条2項)。",
    "手続と通知。67条1項の処分には、行政手続法第3章は適用しない(67条2項)。知事が他の知事の免許を受けた業者に指示や業務停止をしたときは、免許した知事に通知する(70条3項)。",
  ],
  choices: [
    {
      segments: [
        "免許権者は、宅建業者の事務所の所在地を確知できないときは、その事実を公告し、公告の日から30日を経過しても申出がないときは、その免許を取り消すことができる。",
      ],
      correct: true,
      reasons: [
        { text: "公告から30日で申出がなければ、取り消せるから", correct: true },
        { text: "所在不明だけでは、取り消せないから", correct: false },
        { text: "公告の日に、直ちに取り消されるから", correct: false },
      ],
      explanation:
        "その通り(67条1項)。",
    },
    {
      segments: [
        "免許権者は、宅建業者が免許に付された条件に違反したときは、その免許を取り消すことができる。",
      ],
      correct: true,
      reasons: [
        { text: "条件違反は、任意の取消しの事由だから", correct: true },
        { text: "条件違反は、指示処分しかできないから", correct: false },
        { text: "条件違反では、必ず免許を取り消すから", correct: false },
      ],
      explanation:
        "その通り(66条2項)。",
    },
    {
      segments: [
        "甲県知事が、乙県知事の免許を受けた宅建業者に対し、甲県内の業務に関して指示処分をしたときは、遅滞なく、当該処分の年月日及び内容を乙県知事に通知しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "他県の業者の処分は、免許した知事に知らせるから", correct: true },
        { text: "通知は、国土交通大臣にだけすればよいから", correct: false },
        { text: "指示処分の通知は、必要がないから", correct: false },
      ],
      explanation:
        "その通り(70条3項)。",
    },
    {
      segments: [
        "事務所の所在地を確知できないことを理由とする免許の取消しについては、",
        "行政手続法第3章の不利益処分の手続に関する規定が適用される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "この取消しには、同章を適用しないから", correct: true },
        { text: "すべての監督処分には、聴聞が不要だから", correct: false },
        { text: "所在不明の場合は、必ず聴聞をするから", correct: false },
      ],
      explanation:
        "誤り。適用されません(67条2項)。",
    },
  ],
};
