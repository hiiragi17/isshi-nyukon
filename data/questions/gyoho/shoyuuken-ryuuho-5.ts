import type { Question } from "@/types";

/** q697 8種制限(所有権留保・譲渡担保の禁止)(宅建業法43条3項・4項)。Issue #1302 */
export const shoyuukenRyuuho5: Question = {
  id: "q697",
  topicId: "q76",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q697 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "8種制限(所有権留保・譲渡担保の禁止)",
  law: "宅建業法43条3項・4項",
  scenario:
    "宅建業者Aが、宅建業者でないBに宅地を売り、Bの代金の借入れ(引渡し後1年以上にわたり2回以上の分割返済)について保証をした場合に関して判定せよ。",
  lesson: [
    "業者が買主の借入れを保証したときも、割賦販売と同じく、引渡しまでに登記などの義務を果たすのが原則(43条3項)。",
    "判断の基準は、受け取った代金から、未返済の保証額を引いた額が、代金の10分の3を超えるかどうか。",
  ],
  choices: [
    {
      segments: [
        "受領した代金の額から未返済の保証債務の額を控除した額が代金の10分の3を超えるまでは、Aは、登記などの義務を引渡しまでに履行しなくてもよい場合がある。",
      ],
      correct: true,
      reasons: [
        { text: "その額が10分の3を超えるまでに履行すればよいから", correct: true },
        { text: "保証をすると直ちに全額の登記が必要だから", correct: false },
        { text: "受領額だけで判定するから", correct: false },
      ],
      explanation:
        "控除後の額が10分の3を超えるまでに登記などをします。根拠: 43条3項",
    },
    {
      segments: [
        "Aは、引き渡した後、控除後の額が代金の10分の3を超える支払を受けたときは、",
        "担保の目的で、その宅地を譲り受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "担保目的の譲受けは禁止されるから", correct: true },
        { text: "譲渡担保なら43条の対象外だから", correct: false },
        { text: "保証をしているので譲受けは認められるから", correct: false },
      ],
      explanation:
        "担保のためにその宅地を譲り受けることはできません。根拠: 43条4項",
    },
    {
      segments: [
        "買主が所有権の登記をした後の求償権などを担保する抵当権や不動産売買の先取特権の登記を申請し、又は保証人を立てる見込みがないときでも、",
        "Aは、必ず登記などの義務を履行しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "その見込みがないときは例外とされているから", correct: true },
        { text: "例外はないから", correct: false },
        { text: "保証人がいないだけでは例外にならず、必ず登記が必要だから", correct: false },
      ],
      explanation:
        "担保の見込みがないときは、例外になります。根拠: 43条3項ただし書",
    },
    {
      segments: [
        "宅建業者どうしの取引でAがBの借入れを保証した場合にも、",
        "43条3項の義務は適用される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "43条は業者間の取引には適用されないから", correct: true },
        { text: "保証をした場合は例外なく適用されるから", correct: false },
        { text: "業者間でも買主保護が必要だから", correct: false },
      ],
      explanation:
        "43条は、業者間の取引には適用されません。根拠: 78条2項",
    },
  ],
};
