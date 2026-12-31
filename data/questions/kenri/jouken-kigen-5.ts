import type { Question } from "@/types";

/** q539 条件(随意条件・不法条件・不能条件)(民法130条・132条〜134条)。Issue #1096 */
export const joukenKigen5: Question = {
  id: "q539",
  topicId: "q142",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q539 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "条件(随意条件・不法条件・不能条件)",
  law: "民法130条・132条〜134条",
  scenario:
    "条件を付した法律行為について、次の記述を判定せよ。",
  lesson: [
    "不法と不能。不法な条件は無効。不法な行為をしないことを条件とするものも無効(132条)。不能の停止条件は無効、不能の解除条件は無条件(133条)。",
    "随意条件と不正な成就。債務者の意思のみに係る停止条件は無効(134条)。利益を受ける者が不正に成就させたときは、成就しなかったとみなせる(130条2項)。",
  ],
  choices: [
    {
      segments: [
        "不法な行為をしないことを条件とする法律行為は、無効である。",
      ],
      correct: true,
      reasons: [
        { text: "不法な行為をしないことを条件にしても無効だから", correct: true },
        { text: "不法な行為をしないのは、よいことだから有効", correct: false },
        { text: "条件がないものとして扱うから", correct: false },
      ],
      explanation:
        "その通り(132条後段)。",
    },
    {
      segments: [
        "不能の解除条件を付した法律行為は、無条件とする。",
      ],
      correct: true,
      reasons: [
        { text: "成就しない解除条件は、条件がないのと同じだから", correct: true },
        { text: "不能の条件は、常に無効だから", correct: false },
        { text: "停止条件に変わるから", correct: false },
      ],
      explanation:
        "その通り(133条2項)。",
    },
    {
      segments: [
        "条件が成就することによって利益を受ける当事者が不正にその条件を成就させたときは、相手方は、その条件が成就しなかったものとみなすことができる。",
      ],
      correct: true,
      reasons: [
        { text: "不正な成就は、不成就とみなせるから", correct: true },
        { text: "不正でも、成就は有効だから", correct: false },
        { text: "法律行為が、当然に無効になるから", correct: false },
      ],
      explanation:
        "その通り(130条2項)。",
    },
    {
      segments: [
        "停止条件付法律行為は、その条件が単に債権者の意思のみに係るときも、",
        "債務者の意思のみに係るときと同じく、134条により無効となる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "134条が無効とするのは、債務者の意思のみの場合だから", correct: true },
        { text: "債権者の意思なら、常に無効だから", correct: false },
        { text: "意思に係る条件は、すべて有効だから", correct: false },
      ],
      explanation:
        "誤り。134条が定めるのは、条件が単に債務者の意思のみに係るときです。",
    },
  ],
};
