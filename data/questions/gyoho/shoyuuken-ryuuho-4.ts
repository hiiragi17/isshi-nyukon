import type { Question } from "@/types";

/** q595 割賦販売の所有権留保(登記の時期と例外)(宅建業法43条・78条2項)。Issue #1196 */
export const shoyuukenRyuuho4: Question = {
  id: "q595",
  topicId: "q76",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q595 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "割賦販売の所有権留保(登記の時期と例外)",
  law: "宅建業法43条・78条2項",
  scenario:
    "宅建業者Aが自ら売主となり、宅建業者でないBに宅地を代金3,000万円で割賦販売した場合に関して、次の記述を判定せよ。",
  lesson: [
    "原則。引渡しまでに(引渡しまでに代金の3割を超える支払がなければ、3割を超える支払を受けるまでに)登記などの売主の義務を履行する(43条1項)。",
    "例外と業者間。買主が残代金を担保する抵当権などの登記を申請し又は保証人を立てる見込みがないときは例外。業者間の取引には適用されない(78条2項)。",
  ],
  choices: [
    {
      segments: [
        "Aは、引渡しまでにBから受けた支払が900万円である場合、登記などの義務を履行する時期は、900万円を超える支払を受けるまででよい。",
      ],
      correct: true,
      reasons: [
        { text: "受領額が10分の3を超えるまでに履行するから", correct: true },
        { text: "引渡し時に必ず履行するから", correct: false },
        { text: "代金全額の受領時でよいから", correct: false },
      ],
      explanation:
        "その通り(43条1項)。900万円は3,000万円の10分の3で、超えてはいません。",
    },
    {
      segments: [
        "Bから引渡しまでに1,000万円の支払を受け、Bに抵当権の登記を申請する見込みもある場合、",
        "Aは、引渡し後、代金の全額を受領するまで登記を移さないでおくことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "10分の3を超えるので引渡しまでに履行するから", correct: true },
        { text: "全額受領まで留保できるから", correct: false },
        { text: "10分の5まで留保できるから", correct: false },
      ],
      explanation:
        "誤り。1,000万円は10分の3を超えるので、引渡しまでに履行します(43条1項)。",
    },
    {
      segments: [
        "Aが、代金の10分の3を超える支払を受けた後で宅地を引き渡した場合、",
        "残代金を担保するために、その宅地をBから譲り受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "担保の目的で譲り受けることはできないから", correct: true },
        { text: "残代金があれば譲り受けられるから", correct: false },
        { text: "Bの承諾があれば譲り受けられるから", correct: false },
      ],
      explanation:
        "誤り。担保の目的で譲り受けてはなりません(43条2項)。",
    },
    {
      segments: [
        "Bが宅建業者である場合でも、",
        "Aは、43条1項の登記などの義務を同じように負う。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "業者間には適用されないから", correct: true },
        { text: "すべての買主に適用されるから", correct: false },
        { text: "特約で除けるだけだから", correct: false },
      ],
      explanation:
        "誤り。37条の2から43条までは業者間取引に適用されません(78条2項)。",
    },
  ],
};
