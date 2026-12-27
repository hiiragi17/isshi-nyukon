import type { Question } from "@/types";

/** q283 弁済の充当の合意・指定・順序(○3つ) */
export const bensaiJuutou: Question = {
  id: "q283",
  topicId: "q283",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #894)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「Trueにしてレビュー通ったらマージして」(別セッション経由)で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q283",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "弁済の充当",
  law: "民法488条・489条・490条",
  scenario: "AはBに対し、同じ種類の給付を目的とする数個の債務を負っている。弁済として提供した給付は、全部の債務を消すのに足りない。次の記述を判定せよ。",
  lesson: [
    "充当の順序の合意があれば、それに従う。",
    "合意がなく、元本のほか利息や費用があるときは、費用、利息、元本の順に充てる。費用や利息などの同じ順位の中で足りないときは、下の指定や法律の順序で充てる。",
    "それ以外では、弁済する人が給付の時に指定できる。指定しなければ受け取る人が指定できるが、弁済する人が直ちに異議を述べたら別。",
    "どちらも指定しないときは、法律の順序(弁済期にあるもの、債務者の利益が多いもの、弁済期が先のもの、の順)で充てる。それも同じなら、各債務の額に応じて充てる。",
  ],
  choices: [
    {
      segments: [
        "AとBの間に充当の順序の合意があるときは、",
        "弁済は、その順序に従って充当される。",
      ],
      correct: true,
      reasons: [
        {
          text: "合意があれば、その順序が優先するから",
          correct: true,
        },
        {
          text: "合意があっても、法律の順序が優先するから",
          correct: false,
        },
        {
          text: "合意が有効なのは、裁判所が認めた場合だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り(490条)。",
    },
    {
      segments: [
        "充当の合意がなく、元本だけの債務が数個あるときは、",
        "Aは、給付の時に、充当する債務を指定することができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "指定は、まず弁済をする者ができるから",
          correct: true,
        },
        {
          text: "指定できるのは、弁済を受ける者だけだから",
          correct: false,
        },
        {
          text: "指定には、裁判所の許可が必要だから",
          correct: false,
        },
      ],
      explanation:
        "その通り(488条1項)。",
    },
    {
      segments: [
        "充当の合意がなく、元本のほか利息と費用を支払うべき場合は、",
        "足りない給付は、費用、利息、元本の順に充当される。",
      ],
      correct: true,
      reasons: [
        {
          text: "費用、利息、元本の順と定められているから",
          correct: true,
        },
        {
          text: "元本、利息、費用の順と定められているから",
          correct: false,
        },
        {
          text: "順序は、Aが自由に決められるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(489条1項)。",
    },
    {
      segments: [
        "充当の合意がなく、元本だけの債務で、Aが指定をしないときは、",
        "Bも、充当する債務を指定することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "弁済者が指定しないときは、受領者が受領の時に指定できるから",
          correct: true,
        },
        {
          text: "受領者が指定できるのは、利息がある場合だけだから",
          correct: false,
        },
        {
          text: "指定がなければ、弁済はすべて無効になるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。Bが指定できます。Aが直ちに異議を述べれば別です(488条2項)。",
    },
  ],
};
