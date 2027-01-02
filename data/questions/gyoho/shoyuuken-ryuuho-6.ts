import type { Question } from "@/types";

/** q797 8種制限(所有権留保・譲渡担保の禁止)(宅建業法43条・78条2項)。Issue #1408 */
export const shoyuukenRyuuho6: Question = {
  id: "q797",
  topicId: "q76",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q797 参照",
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
  law: "宅建業法43条・78条2項",
  scenario:
    "宅地建物取引業者が自ら売主となる割賦販売における所有権留保などの禁止に関して判定せよ。",
  lesson: [
    "業者が自ら売主の割賦販売では、引渡しまでに登記などの義務を果たす。ただし、受け取った額が代金の10分の3以下の間は、10分の3を超える支払を受けるまででよい。買主が抵当権の登記や保証人を用意する見込みがないときは別(43条1項)。業者間の取引には適用しない(78条2項)。",
  ],
  choices: [
    {
      segments: [
        "受け取った額が代金の10分の3以下である場合、宅地建物取引業者は、引渡しをしても所有権の移転登記をしないことができる。",
      ],
      correct: true,
      reasons: [
        { text: "受領額が10分の3以下なら登記を留保できるから", correct: true },
        { text: "引渡しと同時に必ず登記が必要だから", correct: false },
        { text: "半額を受け取るまで留保できるから", correct: false },
      ],
      explanation:
        "受領額が代金の10分の3以下なら、登記をまだしなくてかまいません。根拠: 43条1項",
    },
    {
      segments: [
        "買主が代金の10分の5を支払い、残代金を担保する抵当権の登記を申請する見込みがある場合でも、",
        "宅地建物取引業者は、代金の全額が支払われるまで所有権を留保することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "引渡し(受領額が10分の3以下なら超えるまで)までに登記が必要だから", correct: true },
        { text: "代金の半分を超えると解除が必要だから", correct: false },
        { text: "抵当権を設定する場合は留保が義務だから", correct: false },
      ],
      explanation:
        "10分の5を受け取っているので、全額払いを待てず、引渡しまでに登記が必要です。根拠: 43条1項",
    },
    {
      segments: [
        "引渡しをして代金の10分の3を超える支払を受けた後は、宅地建物取引業者は、担保の目的でその物件を譲り受けてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "受領額が10分の3を超えた後の譲渡担保は禁止だから", correct: true },
        { text: "譲渡担保は買主の承諾があればできるから", correct: false },
        { text: "禁止されるのは引渡し前に限るから", correct: false },
      ],
      explanation:
        "引渡し後に10分の3を超えて受け取ったら、譲渡担保はできません。根拠: 43条2項",
    },
    {
      segments: [
        "宅地建物取引業者相互間の割賦販売には、所有権留保の禁止の規定は適用されない。",
      ],
      correct: true,
      reasons: [
        { text: "8種制限は業者間取引に適用されないから", correct: true },
        { text: "業者間でも必ず適用されるから", correct: false },
        { text: "業者間では届出があれば適用されないから", correct: false },
      ],
      explanation:
        "43条は、業者どうしの取引には適用されません。根拠: 78条2項",
    },
  ],
};
