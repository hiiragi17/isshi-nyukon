import type { Question } from "@/types";

/** q372 特別受益の扱いと期間の経過(民法903条・904条・904条の3)。Issue #848 */
export const kiyobunTokubetsuJueki2: Question = {
  id: "q372",
  topicId: "q273",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q372 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "特別受益の扱いと期間の経過",
  law: "民法903条・904条・904条の3",
  scenario:
    "共同相続人の中に、被相続人から生前に贈与などを受けた者がいる場合を考える。",
  lesson: [
    "特別受益。遺贈や生計の資本などの贈与を受けた分は、相続分から差し引く。相続分と同じか超えるときは、相続分を受けられない。被相続人の違う意思表示があれば従う(903条)。",
    "価額と10年。受けた人の行為で贈与の財産がなくなっても、相続開始の時に元のままあるとみなす(904条)。相続開始から10年を過ぎた後の遺産分割では、原則として特別受益や寄与分を使わない(904条の3)。2023年4月1日より前に始まった相続は、10年の経過時か2028年4月1日の経過時の遅いほうまでが期限(改正法附則3条)。",
  ],
  choices: [
    {
      segments: [
        "遺贈の価額が相続分の価額を超えるときでも、",
        "受遺者は、遺贈とは別に、その相続分も受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "遺贈や贈与が相続分以上なら、相続分を受けられないから", correct: true },
        { text: "遺贈を受けた相続人は、相続人の地位を失うから", correct: false },
        { text: "超えるかどうかに関係なく、相続分は半分になるから", correct: false },
      ],
      explanation:
        "誤り。相続分は受けられません(民法903条2項)。",
    },
    {
      segments: [
        "贈与を受けた財産が受贈者の行為によって滅失した場合でも、その贈与の価額は、相続開始の時においてなお原状のままであるものとみなして定める。",
      ],
      correct: true,
      reasons: [
        { text: "受贈者の行為で滅失しても、原状のままとみなされるから", correct: true },
        { text: "滅失した財産は、計算に入れないから", correct: false },
        { text: "価額は、贈与した時の値段で固定されるから", correct: false },
      ],
      explanation:
        "その通り。自分で失っても、あるものとして計算します(民法904条)。",
    },
    {
      segments: [
        "相続開始の時から10年を経過した後にする遺産の分割でも、",
        "特別受益や寄与分の規定は、常に適用される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "10年を過ぎた後の分割には、原則として適用されないから", correct: true },
        { text: "寄与分の規定は、相続開始から1年で使えなくなるから", correct: false },
        { text: "10年を過ぎると、遺産の分割自体ができなくなるから", correct: false },
      ],
      explanation:
        "誤り。10年より後は、原則として適用されません(古い相続には経過措置あり。民法904条の3)。",
    },
    {
      segments: [
        "被相続人が、生前の贈与を相続分の計算で考慮しないという意思を表示しても、",
        "その意思に従う必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "被相続人が違う意思を表示したときは、その意思に従うから", correct: true },
        { text: "意思表示に従うのは、相続人全員が同意した場合だけだから", correct: false },
        { text: "贈与については、どんな意思表示も無効だから", correct: false },
      ],
      explanation:
        "誤り。被相続人の意思が優先します(民法903条3項)。",
    },
  ],
};
