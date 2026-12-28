import type { Question } from "@/types";

/** q361 混同の例外(民法179条・520条)。Issue #848 */
export const kondou2: Question = {
  id: "q361",
  topicId: "q179",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「#998はtrueにしてレビューが通ったらマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q361 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "混同の例外",
  law: "民法179条・520条",
  scenario:
    "物権や債権が、同じ人に帰属する場面を考える。",
  lesson: [
    "物権の混同。所有権と他の物権が同じ人に帰属すると、他の物権は消滅する。ただし、その物又はその物権が第三者の権利の目的のときは消滅しない。所有権以外の物権と、それを目的とする権利も同じ扱い。占有権には使わない(179条)。",
    "債権の混同。債権と債務が同じ人に帰属すると、債権は消滅する。ただし、その債権が第三者の権利の目的のときは消滅しない(520条)。",
  ],
  choices: [
    {
      segments: [
        "地上権を目的とする抵当権を有するBが、その地上権を取得した場合、その抵当権が第三者の権利の目的でなく、地上権にも他の第三者の権利がないときは、抵当権は消滅する。",
      ],
      correct: true,
      reasons: [
        { text: "所有権以外の物権と、それを目的とする権利が同じ人に帰属すると、権利は消滅するから", correct: true },
        { text: "混同で権利が消えるのは、所有権を取得した場合に限られるから", correct: false },
        { text: "抵当権は、どのような場合も混同で消滅しないから", correct: false },
      ],
      explanation:
        "その通り。地上権とその上の抵当権でも混同が起きます(民法179条2項)。",
    },
    {
      segments: [
        "Bの地上権にCの抵当権が設定されている場合において、Bがその土地の所有権を取得したときは、",
        "Bの地上権は、混同により消滅する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "地上権が第三者の抵当権の目的なので、消滅しないから", correct: true },
        { text: "所有権を取得すれば、他の物権は例外なく消滅するから", correct: false },
        { text: "地上権は、所有権を取得しても占有権と同じく消滅しないから", correct: false },
      ],
      explanation:
        "誤り。Cの抵当権を守るため、地上権は残ります(民法179条1項ただし書)。",
    },
    {
      segments: [
        "AのBに対する債権について、相続によりBが債権者の地位を承継し、その債権が第三者の権利の目的でないときでも、",
        "その債権は消滅しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "債権と債務が同じ人に帰属すれば、債権は消滅するから", correct: true },
        { text: "相続で取得した債権には、混同の規定が使われないから", correct: false },
        { text: "債権が消えるのは、当事者が合意した場合だけだから", correct: false },
      ],
      explanation:
        "誤り。自分への債権は混同で消えます(民法520条)。",
    },
    {
      segments: [
        "地上権者Bが、第三者Cの抵当権が設定されているその土地の所有権を取得した場合、",
        "Bの地上権は、混同により消滅する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "土地が第三者の権利の目的なので、地上権は消滅しないから", correct: true },
        { text: "土地に抵当権があると、所有権の取得が無効になるから", correct: false },
        { text: "地上権は、常に抵当権より弱いので消滅するから", correct: false },
      ],
      explanation:
        "誤り。土地が他人の権利の目的なので、地上権は残ります(民法179条1項ただし書)。",
    },
  ],
};
