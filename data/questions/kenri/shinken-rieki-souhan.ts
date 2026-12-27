import type { Question } from "@/types";

/** q282 親権者の財産管理と利益相反行為(○1つ) */
export const shinkenRiekiSouhan: Question = {
  id: "q282",
  topicId: "q282",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #893)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「Trueにしてレビュー通ったらマージして」(別セッション経由)で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q282",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "親権と利益相反",
  law: "民法824条・826条・827条",
  scenario: "Aは、未成年の子BとCの親権を行っている。次の記述を判定せよ。",
  lesson: [
    "親権者は、子の財産を管理し、財産に関する法律行為で子を代表する。子の行為を目的とする債務が生じる場合は、本人の同意が必要。",
    "親権者と子の利益が相反する行為は、特別代理人の選任を家庭裁判所に請求する。",
    "数人の子の間で利益が相反するときも、一方の子のために特別代理人の選任を請求する。",
    "管理は、自分のためにするのと同じ注意で行う。",
  ],
  choices: [
    {
      segments: [
        "BとCの利益が相反する行為については、Aは、",
        "一方の子のために、特別代理人の選任を家庭裁判所に請求しなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "子どうしの利益相反でも、一方に特別代理人が必要だから",
          correct: true,
        },
        {
          text: "子どうしの利益相反は、Aが両方を代理して決められるから",
          correct: false,
        },
        {
          text: "子どうしの利益相反では、法律行為をすること自体ができないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(826条2項)。",
    },
    {
      segments: [
        "AとBの利益が相反する行為であっても、Aは、",
        "Bのためを考えていれば、自分でBを代表してその行為をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "利益が相反する行為は、特別代理人の選任を請求しなければならないから",
          correct: true,
        },
        {
          text: "利益が相反する行為は、Bが単独ですることになっているから",
          correct: false,
        },
        {
          text: "利益が相反する行為は、後見人が自動的に代理するから",
          correct: false,
        },
      ],
      explanation:
        "誤り。特別代理人が必要です(826条1項)。",
    },
    {
      segments: [
        "Bの行為を目的とする債務が生じる契約をAがBに代わってする場合でも、",
        "Bの同意は必要ない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "子の行為を目的とする債務を生じるときは、本人の同意が必要だから",
          correct: true,
        },
        {
          text: "同意が必要なのは、Bが成人した後だけだから",
          correct: false,
        },
        {
          text: "そのような契約は、家庭裁判所だけがするから",
          correct: false,
        },
      ],
      explanation:
        "誤り。本人の同意が必要です(824条ただし書)。",
    },
    {
      segments: [
        "AがBの財産を管理するときは、",
        "善良な管理者の注意をもって行わなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "親権者の管理は、自己のためにするのと同一の注意で足りるから",
          correct: true,
        },
        {
          text: "親権者の管理には、注意の義務がないから",
          correct: false,
        },
        {
          text: "注意の程度は、家庭裁判所が毎年決めるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。自己のためにするのと同一の注意です(827条)。",
    },
  ],
};
