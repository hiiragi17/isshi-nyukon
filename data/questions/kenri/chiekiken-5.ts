import type { Question } from "@/types";

/** q614 地役権(分割・共有・一部の時効消滅)(民法282条・286条・292条・293条)。Issue #1196 */
export const chiekiken5: Question = {
  id: "q614",
  topicId: "q126",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q614 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "地役権(分割・共有・一部の時効消滅)",
  law: "民法282条・286条・292条・293条",
  scenario:
    "Aの甲土地のためにBの乙土地を通行する地役権が設定されている場合に関して、次の記述を判定せよ。",
  lesson: [
    "不可分。共有者の一人は持分について地役権を消滅させられない。土地が分割されると、地役権は各部に存続する(性質上土地の一部のみに関するときを除く。282条)。",
    "時効。要役地が共有なら、一人の完成猶予や更新は他の共有者にも効力がある(292条)。一部の不行使なら、その部分だけが時効消滅する(293条)。",
  ],
  choices: [
    {
      segments: [
        "甲土地が分割された場合、地役権は、その性質により土地の一部のみに関するときを除き、分割後の各部分のために存する。",
      ],
      correct: true,
      reasons: [
        { text: "分割しても地役権は各部に存するから", correct: true },
        { text: "分割で地役権は消えるから", correct: false },
        { text: "一方の土地だけに残るから", correct: false },
      ],
      explanation:
        "その通り(282条2項)。",
    },
    {
      segments: [
        "甲土地がAとCの共有である場合において、Aのために地役権の消滅時効の更新があったときは、",
        "その効力は、Cのためには生じない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "一人の更新は他の共有者にも効力があるから", correct: true },
        { text: "更新は相対効だから", correct: false },
        { text: "持分ごとに時効が進むから", correct: false },
      ],
      explanation:
        "誤り。他の共有者のためにも効力を生じます(292条)。",
    },
    {
      segments: [
        "地役権者が地役権の一部を行使しない場合、",
        "地役権の全部が時効によって消滅する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "行使しない部分だけが消えるから", correct: true },
        { text: "不可分だから全部消えるから", correct: false },
        { text: "地役権は時効消滅しないから", correct: false },
      ],
      explanation:
        "誤り。行使しない部分のみが時効消滅します(293条)。",
    },
    {
      segments: [
        "Bが乙土地を第三者Dに譲渡した場合、Bが負担していた、自己の費用で通路を修繕する義務は、",
        "特約があっても、Dには引き継がれない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "特定承継人も義務を負うから", correct: true },
        { text: "義務は人に帰属するから", correct: false },
        { text: "登記なしでは引き継がれないと定めているから", correct: false },
      ],
      explanation:
        "誤り。設定行為などで負担した修繕義務は、承役地の特定承継人も負います(286条)。",
    },
  ],
};
