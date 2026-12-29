import type { Question } from "@/types";

/** q369 手付解除と債務不履行解除(民法545条・557条)。Issue #848 */
export const tetsuke2: Question = {
  id: "q369",
  topicId: "q212",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「Trueにしてレビュー問題なければマージして次」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q369 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "手付解除と債務不履行解除",
  law: "民法545条・557条",
  scenario:
    "AがBから土地を買い、解約手付を交付した。手付について別段の特約はないものとする。",
  lesson: [
    "手付解除。買主は手付を放棄し、売主は倍額を現実に提供して解除できる。できなくなるのは、相手方が履行に着手した後(557条1項)。",
    "損害賠償。手付解除には545条4項を使わない(557条2項)。債務不履行などによる通常の解除は、損害賠償の請求を妨げない(545条4項)。",
  ],
  choices: [
    {
      segments: [
        "Aは、自ら契約の履行に着手した後は、",
        "Bが履行に着手していなくても、手付を放棄して解除することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "できなくなるのは、相手方が履行に着手した後だから", correct: true },
        { text: "どちらかが履行に着手すれば、双方とも解除できなくなるから", correct: false },
        { text: "手付による解除は、引渡しの日まではいつでもできるから", correct: false },
      ],
      explanation:
        "誤り。相手のBが着手していなければ、Aは解除できます(民法557条1項)。",
    },
    {
      segments: [
        "Aが契約の履行に着手する前は、Bは、手付の倍額を現実に提供して、契約を解除することができる。",
      ],
      correct: true,
      reasons: [
        { text: "相手方の着手前なら、売主は倍額の現実の提供で解除できるから", correct: true },
        { text: "売主は、手付による解除を一切できないから", correct: false },
        { text: "売主が解除するには、買主の承諾が必要だから", correct: false },
      ],
      explanation:
        "その通り。売主は倍額を現実に提供します(民法557条1項)。",
    },
    {
      segments: [
        "手付が交付された契約を、Aが",
        "Bの債務不履行を理由に解除した場合も、Aは損害賠償を請求することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "債務不履行による解除は、損害賠償の請求を妨げないから", correct: true },
        { text: "手付を交付した契約では、債務不履行の解除ができないから", correct: false },
        { text: "手付を交付すると、賠償額は常に手付の額になるから", correct: false },
      ],
      explanation:
        "誤り。賠償できないのは手付解除の場合の話です(民法545条4項・557条2項)。",
    },
    {
      segments: [
        "Bが履行に着手していなくても、",
        "手付の交付から1か月が経過すれば、Aは手付を放棄して解除することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "解除できなくなる時期は、相手方の履行の着手で決まるから", correct: true },
        { text: "手付による解除の期限は、交付から8日だから", correct: false },
        { text: "手付による解除の期限は、交付から1年だから", correct: false },
      ],
      explanation:
        "誤り。期間の経過だけでは、解除できなくなりません(民法557条1項)。",
    },
  ],
};
