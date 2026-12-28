import type { Question } from "@/types";

/** q344 選択債権(民法406条・407条・408条・409条・410条)。Issue #848 */
export const sentakuSaiken: Question = {
  id: "q344",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「true にして、レビュー通過後にマージして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q344 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "選択債権",
  law: "民法406条・408条・409条・410条",
  scenario:
    "AはBに対し、甲か乙のどちらか一方を引き渡す債務を負っている。どちらにするかは、選択で定まる。",
  lesson: [
    "選択権者と行使。選択権は、原則として債務者にある(406条)。相手方への意思表示で行使し、相手方の承諾がなければ撤回できない(407条)。弁済期に、相手方が相当の期間を定めて催告しても選択しないときは、選択権は相手方に移る(408条)。",
    "第三者と不能。第三者が選択できない、又は選択する意思がないときは、選択権は債務者に移る(409条2項)。給付の中に不能のものがあり、それが選択権者の過失によるときは、債権は残りについて存在する(410条)。",
  ],
  choices: [
    {
      segments: [
        "別段の定めがない場合、甲と乙のどちらを引き渡すかの選択権は、Aに属する。",
      ],
      correct: true,
      reasons: [
        { text: "選択債権の選択権は、債務者に属するから", correct: true },
        { text: "選択権は、常に債権者に属するから", correct: false },
        { text: "選択権は、裁判所が定めることになっているから", correct: false },
      ],
      explanation:
        "その通り。原則として、選ぶのは債務者です(民法406条)。",
    },
    {
      segments: [
        "Aが甲を選択する意思表示をBにした後でも、",
        "Aは、Bの承諾を得ずに、その意思表示を撤回することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "選択の意思表示は、相手方の承諾を得なければ撤回できないから", correct: true },
        { text: "選択の意思表示は、引渡しまでは自由に撤回できるから", correct: false },
        { text: "選択の意思表示は、相手方が承諾しても撤回できないから", correct: false },
      ],
      explanation:
        "誤り。一度した選択は、相手の承諾がなければ撤回できません(民法407条2項)。",
    },
    {
      segments: [
        "弁済期にある場合において、Bが相当の期間を定めて催告しても、Aがその期間内に選択をしないときは、選択権はBに移転する。",
      ],
      correct: true,
      reasons: [
        { text: "相手方の催告の期間内に選択権者が選択しないときは、選択権は相手方に移るから", correct: true },
        { text: "催告に応じなければ、債権そのものが消滅するから", correct: false },
        { text: "催告に応じなくても、選択権は債務者にとどまるから", correct: false },
      ],
      explanation:
        "その通り。選ばないままでいると、選択権は相手に移ります(民法408条)。",
    },
    {
      segments: [
        "第三者Cが選択をすべき場合において、Cが選択をする意思を有しないときは、",
        "選択権は、債権者Bに移転する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "第三者が選択できないか選択の意思がないときは、選択権は債務者に移るから", correct: true },
        { text: "第三者が選択しなければ、債権は消滅するから", correct: false },
        { text: "第三者が選択しないときは、裁判所が代わって選択するから", correct: false },
      ],
      explanation:
        "誤り。移るのは債務者Aです(民法409条2項)。",
    },
  ],
};
