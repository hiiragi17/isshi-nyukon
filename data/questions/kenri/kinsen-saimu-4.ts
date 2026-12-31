import type { Question } from "@/types";

/** q625 法定利率の変動と金銭債務の遅延損害(民法404条・419条)。Issue #1196 */
export const kinsenSaimu4: Question = {
  id: "q625",
  topicId: "q279",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q625 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "法定利率の変動と金銭債務の遅延損害",
  law: "民法404条・419条",
  scenario:
    "利率と金銭債務の不履行に関して、次の記述を判定せよ。",
  lesson: [
    "法定利率。年3%だが、法務省令で定めるところにより、3年を1期として変動する(404条2項・3項)。利息の利率の定めがなければ、最初の利息発生時の法定利率による(1項)。",
    "遅延損害。遅滞の最初の時点の法定利率で定め、約定利率が超えるときは約定利率。損害の証明は不要で、不可抗力は抗弁にならない(419条)。",
  ],
  choices: [
    {
      segments: [
        "法定利率は、法務省令で定めるところにより、3年を1期として、期ごとに変動する。",
      ],
      correct: true,
      reasons: [
        { text: "3年ごとに見直す変動制だから", correct: true },
        { text: "5年ごとに変わるから", correct: false },
        { text: "固定だから", correct: false },
      ],
      explanation:
        "その通り(404条3項)。",
    },
    {
      segments: [
        "遅延損害金の利率が法定利率による場合、その利率は、",
        "債務者が実際に支払った日の法定利率で計算される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "遅滞の最初の時点の法定利率によるから", correct: true },
        { text: "支払日の利率だから", correct: false },
        { text: "判決の日の利率だから", correct: false },
      ],
      explanation:
        "誤り。債務者が遅滞の責任を負った最初の時点の法定利率です(419条1項)。",
    },
    {
      segments: [
        "金銭債務の不履行による損害賠償を請求する場合、債権者は、",
        "実際に受けた損害の額を証明しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "損害の証明は不要だから", correct: true },
        { text: "証明が常に必要だから", correct: false },
        { text: "裁判所が認定するから", correct: false },
      ],
      explanation:
        "誤り。損害の証明をすることを要しません(419条2項)。",
    },
    {
      segments: [
        "金銭債務を履行できなかった原因が大地震であった場合、債務者は、",
        "不可抗力を理由に、遅延損害の賠償を免れることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "不可抗力は抗弁にならないから", correct: true },
        { text: "天災は免責されるから", correct: false },
        { text: "責めに帰さないから", correct: false },
      ],
      explanation:
        "誤り。不可抗力をもって抗弁とすることはできません(419条3項)。",
    },
  ],
};
