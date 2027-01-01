import type { Question } from "@/types";

/** q734 不在者の財産管理・失踪宣告(民法28条・30条〜32条)。Issue #1408 */
export const fuzaisha5: Question = {
  id: "q734",
  topicId: "q177",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「続けてください」(2027-01-01。q730 以降の20問を続けるかの問いへの返事)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q734 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "不在者の財産管理・失踪宣告",
  law: "民法28条・30条〜32条",
  scenario:
    "不在者Aの財産管理と失踪の宣告に関して判定せよ。",
  lesson: [
    "普通失踪は7年、危難失踪は危難が去った後1年で宣告できる(30条)。死亡とみなす時は、普通失踪は7年の満了時、危難失踪は危難が去った時(31条)。",
  ],
  choices: [
    {
      segments: [
        "不在者の生死が7年間明らかでないときは、家庭裁判所は、利害関係人の請求により、失踪の宣告をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "普通失踪の期間は7年だから", correct: true },
        { text: "期間は1年だから", correct: false },
        { text: "検察官の請求でも宣告できるから", correct: false },
      ],
      explanation:
        "普通失踪は7年で、請求できるのは利害関係人です。根拠: 30条1項",
    },
    {
      segments: [
        "普通失踪の宣告を受けた者は、",
        "失踪の宣告がされた時に死亡したものとみなされる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "7年の期間が満了した時に死亡とみなすから", correct: true },
        { text: "宣告の時が基準だから", correct: false },
        { text: "最後に消息があった時が基準だから", correct: false },
      ],
      explanation:
        "死亡とみなす時は、7年の期間が満了した時です。根拠: 31条",
    },
    {
      segments: [
        "失踪の宣告によって財産を得た者は、宣告が取り消された場合、",
        "利益の有無にかかわらず、得た財産の全部を返還しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "返還は現に利益を受けている限度だから", correct: true },
        { text: "返還の義務はないから", correct: false },
        { text: "利息を付けて返すから", correct: false },
      ],
      explanation:
        "権利は失いますが、返すのは現に利益を受けている限度です。根拠: 32条2項",
    },
    {
      segments: [
        "家庭裁判所が選任した管理人は、",
        "103条の権限を超える行為も、家庭裁判所の許可を得ずにすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "権限を超える行為は許可が必要だから", correct: true },
        { text: "利害関係人の同意があれば足りるから", correct: false },
        { text: "管理人は処分も自由にできるから", correct: false },
      ],
      explanation:
        "保存や利用改良の範囲を超える行為には、許可がいります。根拠: 28条",
    },
  ],
};
