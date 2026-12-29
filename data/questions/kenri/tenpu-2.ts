import type { Question } from "@/types";

/** q376 動産の付合・混和と償金(民法243条・244条・245条・248条)。Issue #848 */
export const tenpu2: Question = {
  id: "q376",
  topicId: "q281",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q376 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "動産の付合・混和と償金",
  law: "民法243条・244条・245条・248条",
  scenario:
    "所有者の違う物が一つになった場合について考える。",
  lesson: [
    "動産の付合。壊さないと分けられない(分けるのに費用がかかりすぎる)ときは、主たる動産の所有者のものになる(243条)。主従の区別ができなければ、付合時の価格の割合で共有する(244条)。",
    "混和と償金。所有者の違う物が混ざって見分けられないときは、243条と244条を準用する(245条)。所有権を失って損をした人は、償金を請求できる(248条)。",
  ],
  choices: [
    {
      segments: [
        "所有者を異にする数個の動産が、分離するのに過分の費用を要する状態で付合したときは、その合成物の所有権は、主たる動産の所有者に帰属する。",
      ],
      correct: true,
      reasons: [
        { text: "分離に過分の費用がかかる場合も、主たる動産の所有者のものになるから", correct: true },
        { text: "分離に費用がかかるだけなら、付合は成立しないから", correct: false },
        { text: "合成物は、先に持っていた人のものになるから", correct: false },
      ],
      explanation:
        "その通り。壊さず分けられても、費用がかかりすぎれば同じです(民法243条)。",
    },
    {
      segments: [
        "付合した動産について主従の区別をすることができないときは、",
        "各動産の所有者は、価格に関係なく等しい割合で合成物を共有する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "付合の時の価格の割合で共有するから", correct: true },
        { text: "主従の区別ができなければ、合成物は国のものになるから", correct: false },
        { text: "区別できないときは、付合はなかったことになるから", correct: false },
      ],
      explanation:
        "誤り。付合の時の価格の割合で共有します(民法244条)。",
    },
    {
      segments: [
        "所有者を異にする物が混和して識別することができなくなった場合には、動産の付合に関する規定が準用される。",
      ],
      correct: true,
      reasons: [
        { text: "混和には、243条と244条が準用されるから", correct: true },
        { text: "混和した物は、常に量の多い人のものになるから", correct: false },
        { text: "混和には、不動産の付合の規定が使われるから", correct: false },
      ],
      explanation:
        "その通り。穀物や液体が混ざった場合などです(民法245条)。",
    },
    {
      segments: [
        "付合により自分の動産の所有権を失って損失を受けた者は、不当利得の規定に従い、その償金を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "損失を受けた者は、償金を請求できるから", correct: true },
        { text: "付合で所有権を失えば、何の請求もできないから", correct: false },
        { text: "請求できるのは、物を元に戻すことだけだから", correct: false },
      ],
      explanation:
        "その通り。お金で調整します(民法248条)。",
    },
  ],
};
