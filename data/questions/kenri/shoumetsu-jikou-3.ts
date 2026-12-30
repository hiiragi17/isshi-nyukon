import type { Question } from "@/types";

/** q450 消滅時効(民法151条・152条・166条・167条・169条)。Issue #1096 */
export const shoumetsuJikou3: Question = {
  id: "q450",
  topicId: "q44",
  addedAt: "2026-12-30",
  verified: false,
  source: {
    level: "unverified",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と見比べて作問した(AIの下書き照合。人は確認していない)。kenri-verification.md q450 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "unchecked",
  },
  category: "権利関係(民法)",
  topic: "消滅時効",
  law: "民法151条・152条・166条・167条・169条",
  scenario:
    "債権の消滅時効について、次の記述を判定せよ。",
  lesson: [
    "承認と協議の合意。権利の承認は、時効を更新させる。承認に、相手方の権利を処分する行為能力や権限はいらない(152条)。書面の協議の合意の猶予は、原則として合意から1年まで。1年未満の協議期間を定めたときや、協議の拒絶が通知されたときは、別の時点になる(151条1項)。猶予中に書面で合意し直すと、通じて5年を超えない範囲で延びる(同条2項)。",
    "長くなる期間。生命・身体の侵害による損害賠償請求権は、行使できる時からの10年が20年になる(167条)。確定判決で確定した権利は、短い定めがあっても10年。確定の時に弁済期が来ていない債権は別(169条)。",
  ],
  choices: [
    {
      segments: [
        "確定判決によって確定した権利で、確定の時に弁済期が到来している債権は、10年より短い時効期間の定めがあるものであっても、その時効期間は10年となる。",
      ],
      correct: true,
      reasons: [
        { text: "確定判決で確定した権利は、時効期間が10年になるから", correct: true },
        { text: "確定判決を得た債権は、時効にかからなくなるから", correct: false },
        { text: "確定した後も、もとの短い期間がそのまま使われるから", correct: false },
      ],
      explanation:
        "その通り(169条)。",
    },
    {
      segments: [
        "時効の更新事由である権利の承認をするには、",
        "相手方の権利を処分することができる行為能力又は権限が必要である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "承認には、処分の行為能力や権限がいらないから", correct: true },
        { text: "承認は、裁判上でしか行えないから", correct: false },
        { text: "承認には、家庭裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "誤り。必要ありません(152条2項)。",
    },
    {
      segments: [
        "人の生命又は身体の侵害による損害賠償請求権は、債務不履行によるものであっても、権利を行使することができる時から",
        "10年間行使しないときは、時効によって消滅する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "生命や身体の侵害では、この期間が20年になるから", correct: true },
        { text: "債務不履行による請求権は、時効にかからないから", correct: false },
        { text: "この期間は、不法行為と同じ3年だから", correct: false },
      ],
      explanation:
        "誤り。20年です(167条)。",
    },
    {
      segments: [
        "権利についての協議を行う旨の合意が書面でされ、協議を行う期間の定めも協議を拒絶する通知もないときは、",
        "協議が続いている限り、期間の制限なく時効は完成しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "猶予は、合意があった時から1年を経過するまでだから", correct: true },
        { text: "書面の合意には、時効の完成を猶予する効力がないから", correct: false },
        { text: "猶予は、合意があった時から6か月を経過するまでだから", correct: false },
      ],
      explanation:
        "誤り。1年です(151条1項1号)。",
    },
  ],
};
