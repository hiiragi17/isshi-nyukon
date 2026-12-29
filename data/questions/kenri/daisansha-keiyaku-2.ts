import type { Question } from "@/types";

/** q379 第三者の権利の発生と解除(民法537条・538条・539条)。Issue #848 */
export const daisanshaKeiyaku2: Question = {
  id: "q379",
  topicId: "q291",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q379 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "第三者の権利の発生と解除",
  law: "民法537条・538条・539条",
  scenario:
    "AがBとの契約で、第三者Cに給付をすることを約した(Aが債務者、Bが相手方)。",
  lesson: [
    "権利の発生。Cは、Aに直接請求できる。Cの権利は、CがAに利益を受ける意思を表示した時に発生する。契約の時にCがいなくても、契約の効力は妨げられない(537条)。",
    "発生した後。当事者は変更も消滅もできない。AがCに履行しないとき、BはCの承諾がなければ解除できない。AはCに、契約にもとづく抗弁を主張できる(538条・539条)。",
  ],
  choices: [
    {
      segments: [
        "Cの権利は、",
        "AとBの契約が成立した時に、当然に発生する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "第三者が受益の意思を表示した時に発生するから", correct: true },
        { text: "Cの権利は、Aが履行を始めた時に発生するから", correct: false },
        { text: "第三者は、権利を取得することがないから", correct: false },
      ],
      explanation:
        "誤り。Cの意思表示が必要です(民法537条3項)。",
    },
    {
      segments: [
        "契約の成立の時にCがまだ存在していなくても、そのためにこの契約の効力が妨げられることはない。",
      ],
      correct: true,
      reasons: [
        { text: "第三者がまだいなくても、契約は有効にできるから", correct: true },
        { text: "契約の時に第三者がいなければ、無効になるから", correct: false },
        { text: "第三者がいない場合は、国が代わりに受益者になるから", correct: false },
      ],
      explanation:
        "その通り。これから生まれる人のためにも約束できます(民法537条2項)。",
    },
    {
      segments: [
        "Cの権利が発生した後、AがCに対する債務を履行しないときは、",
        "Bは、Cの承諾を得ないで契約を解除することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "解除には、第三者の承諾が必要だから", correct: true },
        { text: "第三者の権利が発生したら、どんな場合も解除できないから", correct: false },
        { text: "解除できるのは、Cだけだから", correct: false },
      ],
      explanation:
        "誤り。Cの承諾が必要です(民法538条2項)。",
    },
    {
      segments: [
        "Aは、Bとの契約に基づく抗弁があっても、",
        "Cに対しては、その抗弁を主張することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "債務者は、契約にもとづく抗弁を第三者にも主張できるから", correct: true },
        { text: "第三者には、どんな抗弁も認められないから", correct: false },
        { text: "抗弁を主張するには、裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "誤り。Cにも主張できます(民法539条)。",
    },
  ],
};
