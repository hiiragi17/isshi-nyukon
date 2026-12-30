import type { Question } from "@/types";

/** q462 条件(既成条件・不法条件・不能条件)(民法130条・131条・132条・133条)。Issue #1096 */
export const joukenKigen3: Question = {
  id: "q462",
  topicId: "q142",
  addedAt: "2026-12-30",
  verified: false,
  source: {
    level: "unverified",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と見比べて作問した(AIの下書き照合。人は確認していない)。kenri-verification.md q462 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "unchecked",
  },
  category: "権利関係(民法)",
  topic: "条件(既成条件・不法条件・不能条件)",
  law: "民法130条・131条・132条・133条",
  scenario:
    "条件を付した法律行為について、次の記述を判定せよ。",
  lesson: [
    "既成条件。法律行為の時に条件が既に成就していれば、停止条件なら無条件、解除条件なら無効(131条1項)。",
    "不法・不能・不正な成就。不法な条件を付した法律行為は無効(132条)。不能の停止条件を付したものは無効、不能の解除条件なら無条件(133条)。利益を受ける当事者が不正に条件を成就させたら、相手方は成就しなかったとみなせる(130条2項)。",
  ],
  choices: [
    {
      segments: [
        "条件が法律行為の時に既に成就していた場合において、その条件が停止条件であるときは、その法律行為は無条件となる。",
      ],
      correct: true,
      reasons: [
        { text: "既に成就した停止条件なら、無条件になるから", correct: true },
        { text: "既に成就した条件を付けた行為は、すべて無効だから", correct: false },
        { text: "成就していても、改めて成就するまで効力がないから", correct: false },
      ],
      explanation:
        "その通り(131条1項)。",
    },
    {
      segments: [
        "不法な条件を付した法律行為は、",
        "条件がないものとして、有効になる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "不法な条件を付けた行為は、無効になるから", correct: true },
        { text: "不法な条件は、当事者が合意すれば有効だから", correct: false },
        { text: "条件が成就するまでは、有効とされるから", correct: false },
      ],
      explanation:
        "誤り。無効です(132条)。",
    },
    {
      segments: [
        "不能の停止条件を付した法律行為は、",
        "無条件となる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "不能の停止条件を付けた行為は、無効だから", correct: true },
        { text: "不能の条件は、いつか成就すると扱われるから", correct: false },
        { text: "不能かどうかは、条件の効力に影響しないから", correct: false },
      ],
      explanation:
        "誤り。無効です(133条1項)。",
    },
    {
      segments: [
        "条件の成就によって利益を受ける当事者が不正にその条件を成就させた場合でも、相手方は、",
        "その条件が成就しなかったものとみなすことはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "不正な成就なら、相手方は不成就とみなせるから", correct: true },
        { text: "条件が成就した以上、誰も争えないから", correct: false },
        { text: "相手方は、損害がないと何も主張できないから", correct: false },
      ],
      explanation:
        "誤り。みなせます(130条2項)。",
    },
  ],
};
