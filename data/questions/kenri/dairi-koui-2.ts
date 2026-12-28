import type { Question } from "@/types";

/** q353 代理行為の要件と権限(民法99条〜103条)。Issue #848 */
export const dairiKoui2: Question = {
  id: "q353",
  topicId: "q275",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「#986はtrueにしてレビュー通ったらマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q353 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "代理行為の要件と権限",
  law: "民法99条〜103条",
  scenario:
    "Bは、Aの代理人として、Cと取引をする。",
  lesson: [
    "効果。代理人が権限内で本人のためと示してした意思表示は、本人に効力が生じる。相手方が代理人にした意思表示も同じ(99条)。示さなくても、相手方が知り又は知ることができたときは、本人に効力が生じる(100条)。",
    "事情と権限。特定の行為を委託された代理人がその行為をしたとき、本人は、自分が知っていた事情について代理人の不知を主張できない(101条3項)。権限の定めのない代理人は、保存行為と、性質を変えない範囲の利用・改良だけができる(103条)。",
  ],
  choices: [
    {
      segments: [
        "CがAの代理人Bに対してした意思表示は、",
        "その権限内のものであっても、Aに対して直接には効力を生じない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "代理の規定は、第三者が代理人に対してした意思表示にも準用されるから", correct: true },
        { text: "代理は、代理人がする意思表示だけの制度だから", correct: false },
        { text: "代理人が受けた意思表示は、本人に伝えた時に効力を生ずるから", correct: false },
      ],
      explanation:
        "誤り。相手方が代理人にした意思表示も、本人に直接効きます(民法99条2項)。",
    },
    {
      segments: [
        "BがAのためにすることを示さなかった場合は、",
        "CがそのことをBの言動から知ることができたときでも、契約の効力はAに生じない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相手方が本人のためと知ることができたときは、本人に効力が生ずるから", correct: true },
        { text: "本人のためと示さなければ、どのような場合も代理にならないから", correct: false },
        { text: "相手方が実際に知っていた場合に限り、本人に効力が生ずるから", correct: false },
      ],
      explanation:
        "誤り。知ることができたときも、本人Aに効力が生じます(民法100条ただし書)。",
    },
    {
      segments: [
        "Bが特定の法律行為をすることを委託され、その行為をした場合、Aは、自ら知っていた事情について、Bが知らなかったことを主張することができない。",
      ],
      correct: true,
      reasons: [
        { text: "本人が知っていた事情について、代理人が知らなかったことを主張できないから", correct: true },
        { text: "事情を知っていたかは、常に代理人だけを基準にするから", correct: false },
        { text: "本人が知っていた事情があると、代理権がなくなるから", correct: false },
      ],
      explanation:
        "その通り。知っていた本人は、代理人の不知を盾にできません(民法101条3項)。",
    },
    {
      segments: [
        "権限の定めのない代理人Bは、",
        "代理の目的物の性質を変える改良行為もすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "権限の定めのない代理人の改良は、性質を変えない範囲に限られるから", correct: true },
        { text: "権限の定めがなければ、代理人は何でもできるから", correct: false },
        { text: "権限の定めのない代理人は、保存行為もできないから", correct: false },
      ],
      explanation:
        "誤り。性質を変えない範囲の利用・改良までです(民法103条)。",
    },
  ],
};
