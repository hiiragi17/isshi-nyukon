import type { Question } from "@/types";

/** q378 指定による弁済の充当(民法488条1項〜4項・489条・491条)。Issue #848 */
export const bensaiJuutou2: Question = {
  id: "q378",
  topicId: "q283",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q378 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "指定による弁済の充当",
  law: "民法488条1項〜4項・489条・491条",
  scenario:
    "Aは、Bに対して、同じ種類の給付を目的とする数個の債務を負っている。Aの弁済は、全部の債務を消すのに足りない。充当の合意はなく、利息や費用もない。",
  lesson: [
    "指定。弁済する人が給付の時に指定できる。指定しなければ、受け取る人が受領の時に指定できる。ただし、弁済する人が直ちに異議を述べたら別。指定は相手への意思表示でする(488条1項〜3項)。",
    "法定の順序と準用。どちらも指定しなければ、弁済期にあるものを先に、次に弁済の利益が多いものを先にする(488条4項)。1個の債務を数回に分けて払う約束でも、足りなければ同じように扱う(491条)。",
  ],
  choices: [
    {
      segments: [
        "Aは、給付の時に、その弁済を充当すべき債務を指定することができる。",
      ],
      correct: true,
      reasons: [
        { text: "弁済する側が、給付の時に指定できるから", correct: true },
        { text: "指定できるのは、受け取るBだけだから", correct: false },
        { text: "指定は、給付から1か月後にすればよいから", correct: false },
      ],
      explanation:
        "その通り。まず弁済する人に指定権があります(民法488条1項)。",
    },
    {
      segments: [
        "Aが指定をせず、Bが受領の時に充当先を指定した場合でも、Aがその充当に対して直ちに異議を述べたときは、その指定は効力を生じない。",
      ],
      correct: true,
      reasons: [
        { text: "弁済者が直ちに異議を述べれば、受領者の指定は通らないから", correct: true },
        { text: "受領者の指定には、弁済者は異議を言えないから", correct: false },
        { text: "異議は、1年以内ならいつでも述べられるから", correct: false },
      ],
      explanation:
        "その通り。すぐに異議を言えば指定は通りません(民法488条2項ただし書)。",
    },
    {
      segments: [
        "充当の指定は、相手方に対する意思表示によってする。",
      ],
      correct: true,
      reasons: [
        { text: "指定は、相手への意思表示でするから", correct: true },
        { text: "指定は、書面を公証人に出してするから", correct: false },
        { text: "指定は、心の中で決めるだけで効力が生じるから", correct: false },
      ],
      explanation:
        "その通り。相手に伝えて指定します(民法488条3項)。",
    },
    {
      segments: [
        "AもBも指定をしないときで、弁済期にある債務と弁済期にない債務があるときは、",
        "弁済期にない債務から先に充当する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "弁済期にあるものを先に充当するから", correct: true },
        { text: "指定がなければ、弁済は無効になるから", correct: false },
        { text: "指定がなければ、一番新しい債務から充当するから", correct: false },
      ],
      explanation:
        "誤り。まず弁済期にあるものに充当します(民法488条4項1号)。",
    },
  ],
};
