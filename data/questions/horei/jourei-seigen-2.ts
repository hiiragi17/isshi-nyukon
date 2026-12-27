import type { Question } from "@/types";

/** q261 条例による指定と制限の付加(○1つ) */
export const jouReiSeigen2: Question = {
  id: "q261",
  topicId: "q49",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #868)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「True にして」で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q261",
  },
  lawVersion: {
    revisionId: "325AC0000000201_20260401_507AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "法令上の制限",
  topic: "条例による建築制限",
  law: "建築基準法39条・40条・43条3項・50条",
  scenario: "建築基準法と地方公共団体の条例に関する次の記述を判定せよ。",
  lesson: [
    "災害危険区域は、地方公共団体が条例で指定し、建築の制限も条例で定める。",
    "地方の気候や風土、建築物の用途・規模によっては、条例で制限を附加できる。",
    "特殊建築物などでは、条例で道路との関係の制限を付加できる。",
    "用途地域内などの敷地・構造・設備の制限は、条例で定める。",
  ],
  choices: [
    {
      segments: [
        "災害危険区域は、",
        "都道府県知事が、都市計画に定めて指定する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "地方公共団体が、条例で指定するものだから",
          correct: true,
        },
        {
          text: "国土交通大臣が、告示で指定するものだから",
          correct: false,
        },
        {
          text: "市町村長が、建築確認の際に指定するものだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。指定するのは地方公共団体の条例です(39条1項)。",
    },
    {
      segments: [
        "地方公共団体は、気候や風土の特殊性などから法の規定だけでは目的を十分に達しにくいと認める場合、",
        "条例で、建築物の敷地、構造又は建築設備に必要な制限を附加することができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "条例で制限を附加することが認められているから",
          correct: true,
        },
        {
          text: "制限の附加は、政令でしか行えないから",
          correct: false,
        },
        {
          text: "条例では、法の制限を緩めることしかできないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。地域の事情に合わせて厳しくできます(40条)。",
    },
    {
      segments: [
        "地方公共団体は、特殊建築物について避難の安全を十分に確保しにくいと認めても、",
        "条例で、敷地が道路に接する部分の長さに関する制限を付加することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "条例で、接道する長さなどの制限を付加できるから",
          correct: true,
        },
        {
          text: "接道の制限は、国土交通大臣だけが定めるから",
          correct: false,
        },
        {
          text: "特殊建築物には、接道の規定が適用されないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。条例で付加できます(43条3項)。",
    },
    {
      segments: [
        "用途地域内の建築物の敷地や構造の制限で、その地域の指定の目的のために必要なものは、",
        "国土交通省令で定める。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "地方公共団体の条例で定めるものだから",
          correct: true,
        },
        {
          text: "都道府県の都市計画で定めるものだから",
          correct: false,
        },
        {
          text: "建築主事の判断で定めるものだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。条例で定めます(50条)。",
    },
  ],
};
