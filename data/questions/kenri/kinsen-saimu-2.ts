import type { Question } from "@/types";

/** q375 法定利率の変動と金銭債務の特則(民法404条2項・3項・419条1項・3項)。Issue #848 */
export const kinsenSaimu2: Question = {
  id: "q375",
  topicId: "q279",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q375 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "法定利率の変動と金銭債務の特則",
  law: "民法404条2項・3項・419条1項・3項",
  scenario:
    "金銭の支払を目的とする債権と、利息を生ずる債権の利率を考える。",
  lesson: [
    "法定利率。年3%を出発点に、法務省令の定めで3年を1期として見直す(404条2項・3項)。利率の約束がなければ、利息が生じた最初の時点の法定利率による。",
    "金銭債務の特則。支払が遅れた損害賠償は、遅滞の責任を負った最初の時点の法定利率で決める。約定利率が高ければ約定利率。債務者は、不可抗力を理由にできない(419条1項・3項)。",
  ],
  choices: [
    {
      segments: [
        "法定利率は年3パーセントとされ、",
        "この利率が将来変動することはない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "法定利率は、3年を1期として見直されるから", correct: true },
        { text: "法定利率は、毎年必ず1%ずつ上がるから", correct: false },
        { text: "法定利率は、当事者が合意したときだけ変わるから", correct: false },
      ],
      explanation:
        "誤り。3年ごとに変動する仕組みです(民法404条3項)。",
    },
    {
      segments: [
        "金銭債務の不履行について、債務者は、",
        "不可抗力によることを証明すれば、損害賠償の責任を免れる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "金銭債務では、不可抗力を抗弁にできないから", correct: true },
        { text: "金銭債務の不履行には、損害賠償が一切発生しないから", correct: false },
        { text: "不可抗力の証明は、債権者がするものだから", correct: false },
      ],
      explanation:
        "誤り。不可抗力でも責任を免れません(民法419条3項)。",
    },
    {
      segments: [
        "約定利率が法定利率を超えるときは、金銭債務の不履行による損害賠償の額は、約定利率によって定める。",
      ],
      correct: true,
      reasons: [
        { text: "約定利率の方が高ければ、約定利率で計算するから", correct: true },
        { text: "約束した利率は、遅滞の損害賠償には使えないから", correct: false },
        { text: "約定利率と法定利率の平均で計算するから", correct: false },
      ],
      explanation:
        "その通り。高い方の約定利率を使います(民法419条1項ただし書)。",
    },
    {
      segments: [
        "金銭債務の損害賠償の額を定める法定利率は、",
        "債務者が実際に支払をする時点の法定利率による。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "遅滞の責任を負った最初の時点の利率によるから", correct: true },
        { text: "契約を結んだ時点の利率で、常に固定されるから", correct: false },
        { text: "判決が確定した時点の利率によるから", correct: false },
      ],
      explanation:
        "誤り。基準は、遅滞の責任を負った最初の時点です(民法419条1項)。",
    },
  ],
};
