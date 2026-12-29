import type { Question } from "@/types";

/** q377 親権者の財産管理と特別代理人(民法824条・826条2項・827条)。Issue #848 */
export const shinkenRiekiSouhan2: Question = {
  id: "q377",
  topicId: "q282",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q377 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "親権者の財産管理と特別代理人",
  law: "民法824条・826条2項・827条",
  scenario:
    "Aは、未成年の子BとCの親権を行っている。",
  lesson: [
    "財産管理と代表。親権者は子の財産を管理し、財産の法律行為で子を代表する。子の行為を目的とする債務が生じる場合は、本人の同意がいる(824条)。注意の程度は、自分のためにするのと同じ(827条)。",
    "利益相反。親と子、または親権に服する子どうしの利益が相反するときは、特別代理人の選任を家庭裁判所に請求する(826条)。",
  ],
  choices: [
    {
      segments: [
        "Aは、Bの財産を管理するについて、",
        "善良な管理者の注意をもってしなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "自己のためにするのと同一の注意で足りるから", correct: true },
        { text: "親権者の管理には、注意義務がないから", correct: false },
        { text: "管理の注意義務は、子が定めるから", correct: false },
      ],
      explanation:
        "誤り。自分のためにするのと同じ注意です(民法827条)。",
    },
    {
      segments: [
        "Bの行為を目的とする債務を生ずべき場合には、Aは、Bの同意を得なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "子の行為を目的とする債務は、本人の同意が必要だから", correct: true },
        { text: "親権者は、子の同意なくどんな債務も負わせられるから", correct: false },
        { text: "この場合は、家庭裁判所の許可だけが必要だから", correct: false },
      ],
      explanation:
        "その通り。子に働く義務を負わせるには、本人の同意が必要です(民法824条ただし書)。",
    },
    {
      segments: [
        "BとCの利益が相反する行為について、",
        "Aは、BとCの両方を代理してすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "一方の子のために、特別代理人の選任を請求する必要があるから", correct: true },
        { text: "子どうしの利益は、法律上相反しないから", correct: false },
        { text: "親権者は、年長の子だけを代理できるから", correct: false },
      ],
      explanation:
        "誤り。一方のために特別代理人を選んでもらいます(民法826条2項)。",
    },
    {
      segments: [
        "AとBの利益が相反する行為については、",
        "Cが、Bのための特別代理人になる者を選任する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "特別代理人の選任は、家庭裁判所に請求するから", correct: true },
        { text: "利益が相反しても、Aがそのまま代理できるから", correct: false },
        { text: "特別代理人は、市町村長が選任するから", correct: false },
      ],
      explanation:
        "誤り。Aが家庭裁判所に請求します(民法826条1項)。",
    },
  ],
};
