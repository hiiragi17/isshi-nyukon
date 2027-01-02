import type { Question } from "@/types";

/** q822 8種制限(所有権留保・譲渡担保の禁止)(宅建業法43条)。Issue #1408 */
export const shoyuukenRyuuho7: Question = {
  id: "q822",
  topicId: "q76",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「レビュー通ってるのならマージして次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q822 参照",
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
  law: "宅建業法43条",
  scenario:
    "宅地建物取引業者Aが自ら売主となり、宅地建物取引業者でないBに建物を代金3,000万円で割賦販売した場合に関して判定せよ。",
  lesson: [
    "割賦販売では、引渡し(受領額が10分の3以下なら、超えるまで)までに登記などの売主の義務を履行する(43条1項)。引渡し後に10分の3を超えて受け取ったら、担保目的で譲り受けられない(2項)。",
  ],
  choices: [
    {
      segments: [
        "AがBから受け取った額が900万円である場合、Aは、引渡しをしても、それを超える支払を受けるまでは、登記をしなくてもよい。",
      ],
      correct: true,
      reasons: [
        { text: "受領額が10分の3以下の間は登記の義務がまだ生じないから", correct: true },
        { text: "引渡しと同時に必ず登記するから", correct: false },
        { text: "10分の2を超えれば登記するから", correct: false },
      ],
      explanation:
        "900万円は代金の10分の3ちょうどで、超えるまで登記の義務は生じません。根拠: 43条1項",
    },
    {
      segments: [
        "AがBから受け取った額が1,200万円である場合、Aは、建物を引き渡した後も、",
        "代金の全部を受け取るまで、所有権の登記を移さないでおくことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "引渡しまでに登記その他の義務を履行するから", correct: true },
        { text: "全額の受領まで留保できるから", correct: false },
        { text: "特約があれば留保できるから", correct: false },
      ],
      explanation:
        "10分の3を超えて受け取ったら、引渡しまでに登記します。根拠: 43条1項",
    },
    {
      segments: [
        "Bに抵当権若しくは不動産売買の先取特権の登記を申請し、又は保証人を立てる見込みがない場合でも、Aは、",
        "所有権の登記を移さないことは認められない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "見込みがないときは43条1項の例外になるから", correct: true },
        { text: "例外は業者間に限るから", correct: false },
        { text: "例外は認められないから", correct: false },
      ],
      explanation:
        "担保の登記や保証人の見込みがなければ、登記を移さないことも許されます。根拠: 43条1項ただし書",
    },
    {
      segments: [
        "AがBに建物を引き渡し、代金のうち1,000万円を受け取った後、Aは、",
        "残代金の担保のために、その建物をBから譲り受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "10分の3を超える支払を受けた後は譲り受けられないから", correct: true },
        { text: "残代金がある間は譲り受けられるから", correct: false },
        { text: "Bが承諾すれば譲り受けられるから", correct: false },
      ],
      explanation:
        "1,000万円は10分の3を超えるので、担保目的で譲り受けられません。根拠: 43条2項",
    },
  ],
};
