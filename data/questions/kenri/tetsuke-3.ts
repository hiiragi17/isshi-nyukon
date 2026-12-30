import type { Question } from "@/types";

/** q427 手付(民法557条・545条4項)。Issue #848 */
export const tetsuke3: Question = {
  id: "q427",
  topicId: "q212",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「true にしてレビューを通ったらマージまで進めてよい」(別セッションから中継)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q427 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "手付",
  law: "民法557条・545条4項",
  scenario:
    "Aは、自己の建物をBに売る契約を結び、Bは、Aに解約手付を交付した。次の記述を判定せよ。",
  lesson: [
    "手付解除。買主は手付を放棄し、売主は倍額を現実に提供して解除する。相手方が履行に着手した後はできない(557条1項)。",
    "損害賠償。手付解除には、解除権の行使が損害賠償の請求を妨げないとする規定(545条4項)を適用しない(557条2項)。",
  ],
  choices: [
    {
      segments: [
        "Aが契約の履行に着手していなければ、Bは、自ら履行に着手した後でも、手付を放棄して契約を解除することができる。",
      ],
      correct: true,
      reasons: [
        { text: "解除できなくなるのは、相手方が着手した後だから", correct: true },
        { text: "自分が着手したら、手付解除はできないから", correct: false },
        { text: "着手の有無に関係なく、いつでも解除できるから", correct: false },
      ],
      explanation:
        "その通り(557条1項ただし書)。",
    },
    {
      segments: [
        "Aが手付による解除をするには、Bが履行に着手する前に、手付の倍額を現実に提供しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "売主は、倍額の現実の提供が必要だから", correct: true },
        { text: "倍額を返すと告げるだけで足りるから", correct: false },
        { text: "手付と同じ額を返せば足りるから", correct: false },
      ],
      explanation:
        "その通り(557条1項)。",
    },
    {
      segments: [
        "手付による解除には、解除権の行使は損害賠償の請求を妨げないとする民法545条4項の規定は、適用されない。",
      ],
      correct: true,
      reasons: [
        { text: "557条2項が、適用しないと定めているから", correct: true },
        { text: "545条4項は、すべての解除に適用されるから", correct: false },
        { text: "手付解除をした者は、必ず別に賠償するから", correct: false },
      ],
      explanation:
        "その通り(557条2項)。",
    },
    {
      segments: [
        "Aが履行に着手していない場合でも、Bが手付を放棄して解除するには、",
        "Aの承諾を得なければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "手付の放棄による解除に、承諾は要らないから", correct: true },
        { text: "承諾の代わりに、裁判所の許可が必要だから", correct: false },
        { text: "買主は、そもそも手付解除ができないから", correct: false },
      ],
      explanation:
        "誤り。承諾は不要です(557条1項)。",
    },
  ],
};
