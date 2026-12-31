import type { Question } from "@/types";

/** q566 弁済の受領権者と受取証書(民法478条・481条・486条・487条)。Issue #1196 */
export const bensai4: Question = {
  id: "q566",
  topicId: "q79",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q566 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "弁済の受領権者と受取証書",
  law: "民法478条・481条・486条・487条",
  scenario:
    "BがAに対して金銭を弁済する場合に関して、次の記述を判定せよ。",
  lesson: [
    "受領権者の外観。受領権者らしい外観を持つ者への弁済は、弁済者が善意で過失がないときに限り有効(478条)。差押えを受けた債権の第三債務者が自分の債権者に弁済したときは、差押債権者は損害の限度でさらに弁済を請求できる(481条1項)。",
    "受取証書と証書。弁済と引換えに受取証書を請求でき、電磁的記録の提供を請求することもできる(不相当な負担を課すときは別。486条)。全部の弁済をしたときは債権証書の返還を請求できる(487条)。",
  ],
  choices: [
    {
      segments: [
        "取引上の社会通念に照らして受領権者の外観を有する者に対して、Bが善意かつ無過失で弁済したときは、その弁済は効力を有する。",
      ],
      correct: true,
      reasons: [
        { text: "外観を信じた善意無過失の弁済は有効だから", correct: true },
        { text: "受領権限のない者への弁済は、常に無効だから", correct: false },
        { text: "善意であれば、過失があっても有効だから", correct: false },
      ],
      explanation:
        "その通り(478条)。",
    },
    {
      segments: [
        "Bが弁済をするにあたり、受取証書の交付に代えて、",
        "その内容を記録した電磁的記録の提供を請求することは、一切できない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相手に不相当な負担を課すものでなければ、請求できるから", correct: true },
        { text: "受取証書は、書面でなければ効力がないから", correct: false },
        { text: "請求できるのは、債権者だけだから", correct: false },
      ],
      explanation:
        "誤り。電磁的記録の提供を請求できます(486条2項)。",
    },
    {
      segments: [
        "Aに対する債権者がBのAに対する債務を差し押さえた後に、第三債務者のBがAに弁済した場合でも、",
        "差押債権者は、Bに対して、さらに弁済するよう請求することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "差押債権者は、損害の限度でさらに弁済を請求できるから", correct: true },
        { text: "差押え後の弁済は、差押債権者に影響しないから", correct: false },
        { text: "請求できるのは、裁判所だけだから", correct: false },
      ],
      explanation:
        "誤り。差押債権者は、受けた損害の限度で、さらに弁済を請求できます(481条1項)。",
    },
    {
      segments: [
        "債権に関する証書がある場合、Bは、",
        "債務の一部を弁済しただけでも、証書の返還を請求することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "返還を請求できるのは、全部の弁済をしたときだから", correct: true },
        { text: "証書の返還は、請求できないから", correct: false },
        { text: "一部でも弁済すれば、債務が消滅するから", correct: false },
      ],
      explanation:
        "誤り。全部の弁済をしたときに返還を請求できます(487条)。",
    },
  ],
};
