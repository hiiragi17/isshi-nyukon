import type { Question } from "@/types";

/** q268 防火地域・準防火地域の建築物と工作物(○1つ) */
export const boukaChiiki: Question = {
  id: "q268",
  topicId: "q49",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #876)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「True にして」で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q268",
  },
  lawVersion: {
    revisionId: "325AC0000000201_20260401_507AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "法令上の制限",
  topic: "道路・防火・高さ制限",
  law: "建築基準法61条・62条・64条・65条",
  scenario: "建築基準法の防火地域と準防火地域の制限に関する次の記述を判定せよ。",
  lesson: [
    "防火地域・準防火地域の建築物は、延焼のおそれのある開口部に防火戸などを設ける。",
    "屋根は、火の粉による火災を防ぐ構造にする。準防火地域でも同じ。",
    "防火地域内の看板で、屋上に設けるものや高さ3mを超えるものは、主要な部分を不燃材料にする。",
    "地域の内外にわたる建築物は、原則として全部に地域内の規定がかかる。",
  ],
  choices: [
    {
      segments: [
        "防火地域内の看板で、建築物の屋上に設けるものは、",
        "その主要な部分を不燃材料で造り、又は覆わなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "屋上の看板は、高さにかかわらず不燃材料にするから",
          correct: true,
        },
        {
          text: "看板には、防火の規制がないから",
          correct: false,
        },
        {
          text: "屋上の看板は、高さが3mを超える場合だけ対象だから",
          correct: false,
        },
      ],
      explanation:
        "その通り。高さ3mを超える看板も対象です(64条)。",
    },
    {
      segments: [
        "火の粉による火災を防ぐ屋根の構造の規制は、防火地域内の建築物に適用されるが、",
        "準防火地域内の建築物には適用されない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "屋根の規制は、準防火地域内の建築物にも適用されるから",
          correct: true,
        },
        {
          text: "屋根の規制は、地域の指定がない区域だけのものだから",
          correct: false,
        },
        {
          text: "屋根の規制は、木造の建築物にはないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。防火地域と準防火地域の両方が対象です(62条)。",
    },
    {
      segments: [
        "建築物が防火地域と指定のない区域にわたり、防火壁で区画されていない場合は、",
        "敷地の過半が属する側の規定を全部に適用する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "割合にかかわらず、全部に防火地域の規定がかかるから",
          correct: true,
        },
        {
          text: "部分ごとに、それぞれの規定がかかるから",
          correct: false,
        },
        {
          text: "指定のない区域の規定が、全部にかかるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。厳しい側の規定を全部に適用します(65条1項)。",
    },
    {
      segments: [
        "防火地域内にある建築物の門や塀は、",
        "高さ2m以下のものであっても、延焼を防ぐための政令の技術的基準に適合させなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "高さ2m以下の門や塀は、この規定の対象から除かれるから",
          correct: true,
        },
        {
          text: "防火地域の建築物には、この規定がないから",
          correct: false,
        },
        {
          text: "門や塀は、高さに関係なくすべて対象だから",
          correct: false,
        },
      ],
      explanation:
        "誤り。高さ2m以下の門や塀は除かれます(61条ただし書)。",
    },
  ],
};
