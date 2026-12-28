import type { Question } from "@/types";

/** q346 地役権の承継と消滅(民法282条・286条・292条・293条)。Issue #848 */
export const chiekiken2: Question = {
  id: "q346",
  topicId: "q126",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「Trueにしてレビュー通ったらマージして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q346 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "地役権の承継と消滅",
  law: "民法282条・286条・292条・293条",
  scenario:
    "Aは甲土地を所有し、甲土地の便益のために、B所有の乙土地に地役権の設定を受けている。",
  lesson: [
    "共有と工作物。土地の共有者の一人は、持分だけについて地役権を消滅させることはできない(282条)。承役地の所有者が、自己の費用で工作物を設ける義務などを負担したときは、特定承継人もその義務を負う(286条)。",
    "時効。要役地が共有の場合、一人のための時効の完成猶予・更新は、他の共有者にも効力が生じる(292条)。権利の一部を行使しないときは、その部分だけが時効で消滅する(293条)。",
  ],
  choices: [
    {
      segments: [
        "設定行為により、Bが自己の費用で通路を修繕する義務を負担した場合、Bから乙土地を譲り受けたCも、その義務を負担する。",
      ],
      correct: true,
      reasons: [
        { text: "承役地の所有者が負担した工作物の修繕等の義務は、特定承継人も負担するから", correct: true },
        { text: "修繕の義務はB個人の債務なので、承継されないから", correct: false },
        { text: "義務が承継されるのは、相続の場合に限られるから", correct: false },
      ],
      explanation:
        "その通り。土地を買った人にも、修繕の義務が引き継がれます(民法286条)。",
    },
    {
      segments: [
        "甲土地がAとDの共有である場合、",
        "Aは、自己の持分についてだけ、地役権を消滅させることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "土地の共有者の一人は、持分につき、地役権を消滅させることができないから", correct: true },
        { text: "共有者は、自己の持分に関することなら自由に処分できるから", correct: false },
        { text: "持分についての消滅は、Bの承諾があれば認められるから", correct: false },
      ],
      explanation:
        "誤り。持分だけ地役権をなくすことはできません(民法282条1項)。",
    },
    {
      segments: [
        "甲土地がAとDの共有である場合、",
        "Aのために地役権の時効の完成猶予があっても、その効力はDのためには生じない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "要役地の共有者の一人のための完成猶予は、他の共有者にも効力が生じるから", correct: true },
        { text: "時効の完成猶予の効力は、当事者の間だけに生じるのが例外なく原則だから", correct: false },
        { text: "他の共有者に及ぶのは時効の更新だけで、完成猶予は及ばないから", correct: false },
      ],
      explanation:
        "誤り。一人のための完成猶予や更新は、共有者全員に効きます(民法292条)。",
    },
    {
      segments: [
        "Aが地役権の一部だけを行使していない場合、",
        "時効によって、地役権の全部が消滅する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "権利の一部を行使しないときは、その部分だけが時効で消滅するから", correct: true },
        { text: "地役権は分けられないので、一部の不行使で全部が消滅するから", correct: false },
        { text: "地役権は、時効によって消滅することがないから", correct: false },
      ],
      explanation:
        "誤り。消えるのは、使っていない部分だけです(民法293条)。",
    },
  ],
};
