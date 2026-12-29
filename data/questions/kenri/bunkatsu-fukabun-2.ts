import type { Question } from "@/types";

/** q388 分割債権と不可分債権(民法427条〜429条・431条・432条)。Issue #848 */
export const bunkatsuFukabun2: Question = {
  id: "q388",
  topicId: "q339",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてレビュー通ったらマージして次へ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q388 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "分割債権と不可分債権",
  law: "民法427条〜429条・431条・432条",
  scenario:
    "数人の債権者がいる場合について考える。",
  lesson: [
    "分割債権。債権者や債務者が数人いるときは、別段の意思表示がなければ、等しい割合で権利を持ち、義務を負う(427条)。",
    "不可分債権。性質上分けられない債権では、各債権者は全員のために履行を請求でき、債務者は全員のために各債権者に履行できる(428条・432条)。1人が免除などをしても、他の債権者は全部の履行を請求できる(429条)。分けられる債権に変わると、各自の部分だけになる(431条)。",
  ],
  choices: [
    {
      segments: [
        "A・B・CがDに対して300万円の金銭債権を有する場合、別段の意思表示がなければ、Aは、Dに対し、100万円の支払を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "別段の意思表示がなければ、等しい割合で分かれるから", correct: true },
        { text: "債権者の1人は、いつでも全額を請求できるから", correct: false },
        { text: "金銭債権は、全員そろわないと請求できないから", correct: false },
      ],
      explanation:
        "その通り。3人で等分して100万円ずつです(民法427条)。",
    },
    {
      segments: [
        "A・B・Cが性質上不可分の債権を有する場合、Aは、全ての債権者のためにDに対して履行を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "不可分債権の各債権者は、全員のために請求できるから", correct: true },
        { text: "不可分債権は、全員が一緒でないと請求できないから", correct: false },
        { text: "Aが請求できるのは、自分の持分だけだから", correct: false },
      ],
      explanation:
        "その通り。1人で全員のために請求できます(民法428条・432条)。",
    },
    {
      segments: [
        "不可分債権が可分債権となったときは、各債権者は、自己が権利を有する部分についてのみ履行を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "分けられる債権になれば、自分の部分だけになるから", correct: true },
        { text: "可分になっても、各債権者は全部を請求できるから", correct: false },
        { text: "可分になると、債権そのものが消えるから", correct: false },
      ],
      explanation:
        "その通り。可分になれば自分の分だけです(民法431条)。",
    },
    {
      segments: [
        "不可分債権者の1人であるAがDの債務を免除した場合、",
        "BとCは、Dに対し、債務の全部の履行を請求することができなくなる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "1人が免除しても、他の人は全部を請求できるから", correct: true },
        { text: "免除には、債権者全員の同意がいらず全部消えるから", correct: false },
        { text: "免除があると、BとCの請求額は2倍になるから", correct: false },
      ],
      explanation:
        "誤り。他の債権者は全部を請求でき、Aの分の利益をDに返します(民法429条)。",
    },
  ],
};
