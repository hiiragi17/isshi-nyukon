import type { Question } from "@/types";

/** q735 混同(民法179条・520条)。Issue #1408 */
export const kondou5: Question = {
  id: "q735",
  topicId: "q179",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「続けてください」(2027-01-01。q730 以降の20問を続けるかの問いへの返事)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q735 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "混同",
  law: "民法179条・520条",
  scenario:
    "Aが所有する甲土地と、その上の権利の混同に関して判定せよ。",
  lesson: [
    "所有権と他の物権が同じ人に帰属すると、他の物権は消える。物や権利が第三者の権利の目的なら消えない(179条1項・2項)。占有権は別(3項)。",
  ],
  choices: [
    {
      segments: [
        "甲土地の抵当権者Bが甲土地の所有権を取得し、甲土地にも抵当権にも第三者の権利がないときは、抵当権は消滅する。",
      ],
      correct: true,
      reasons: [
        { text: "所有権と抵当権が同じ人に帰属したから", correct: true },
        { text: "抵当権は登記を抹消するまで残るから", correct: false },
        { text: "混同は債権だけの制度だから", correct: false },
      ],
      explanation:
        "守るべき第三者がいなければ、抵当権は消えます。根拠: 179条1項",
    },
    {
      segments: [
        "BがAの甲土地に地上権を持ち、その地上権にCが抵当権を持っている場合、Bが甲土地の所有権を取得しても、地上権は消滅しない。",
      ],
      correct: true,
      reasons: [
        { text: "地上権がCの権利の目的だから", correct: true },
        { text: "地上権は混同で消えることがないから", correct: false },
        { text: "抵当権者Cの承諾がないから", correct: false },
      ],
      explanation:
        "地上権が第三者の権利の目的なので、残ります。根拠: 179条1項ただし書",
    },
    {
      segments: [
        "地上権を目的とする抵当権を持つBが、その地上権を取得し、抵当権が第三者の権利の目的でなく、地上権にも他の第三者の権利がないときは、抵当権は消滅する。",
      ],
      correct: true,
      reasons: [
        { text: "所有権以外の物権にも混同があるから", correct: true },
        { text: "混同は所有権が帰属する場合だけだから", correct: false },
        { text: "抵当権は地上権と両立するから", correct: false },
      ],
      explanation:
        "所有権以外の物権を目的とする権利は、その物権と同じ人に帰属すると、混同で消えます。根拠: 179条2項",
    },
    {
      segments: [
        "Bが甲土地を占有しながら所有権を取得した場合、",
        "Bの占有権は混同により消滅する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "占有権には混同の規定を適用しないから", correct: true },
        { text: "所有権に吸収されるから", correct: false },
        { text: "占有権は第三者がいなければ消えるから", correct: false },
      ],
      explanation:
        "占有権は、混同では消えません。根拠: 179条3項",
    },
  ],
};
