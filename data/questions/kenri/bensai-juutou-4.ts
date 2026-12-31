import type { Question } from "@/types";

/** q547 弁済の充当(指定と順序)(民法488条・489条・490条)。Issue #1096 */
export const bensaiJuutou4: Question = {
  id: "q547",
  topicId: "q283",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q547 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "弁済の充当(指定と順序)",
  law: "民法488条・489条・490条",
  scenario:
    "BがAに対して同種の金銭債務を数個負担する場合の弁済について、次の記述を判定せよ(当事者間に充当の順序の合意はないものとする)。",
  lesson: [
    "指定。弁済をする者は、給付の時に充当先を指定できる。指定しないときは受領者が指定できるが、弁済者が直ちに異議を述べたときは別(488条1項・2項)。指定は相手方への意思表示(3項)。",
    "順序。元本のほか利息と費用があるときは、費用、利息、元本の順に充当する(489条1項)。合意があれば、その順序による(490条)。",
  ],
  choices: [
    {
      segments: [
        "Bが一個又は数個の債務について元本のほか利息及び費用を支払うべき場合において、弁済の給付が債務の全部を消滅させるのに足りないときは、費用、利息、元本の順に充当しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "費用、利息、元本の順だから", correct: true },
        { text: "元本、利息、費用の順だから", correct: false },
        { text: "弁済者が自由に決められるから", correct: false },
      ],
      explanation:
        "その通り(489条1項)。",
    },
    {
      segments: [
        "Bが充当すべき債務を指定しないときは、Aは、受領の時に指定することができるが、Bがその充当に対して直ちに異議を述べたときは、この限りでない。",
      ],
      correct: true,
      reasons: [
        { text: "弁済者の指定がなければ受領者が指定できるから", correct: true },
        { text: "受領者は指定できないから", correct: false },
        { text: "異議を述べても受領者の指定が優先するから", correct: false },
      ],
      explanation:
        "その通り(488条2項)。",
    },
    {
      segments: [
        "弁済の充当の指定は、相手方に対する意思表示によってする。",
      ],
      correct: true,
      reasons: [
        { text: "指定は意思表示でするから", correct: true },
        { text: "書面でしなければならないから", correct: false },
        { text: "裁判所に申し出るから", correct: false },
      ],
      explanation:
        "その通り(488条3項)。",
    },
    {
      segments: [
        "数個の債務を負担するBが弁済をする場合、",
        "充当すべき債務を指定できるのは、Aだけである。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "弁済者が給付の時に指定できるから", correct: true },
        { text: "債権者が常に決めるから", correct: false },
        { text: "古い債務に必ず充当するから", correct: false },
      ],
      explanation:
        "誤り。まず弁済をする者が給付の時に指定できます(488条1項)。",
    },
  ],
};
