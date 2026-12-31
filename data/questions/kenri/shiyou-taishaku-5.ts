import type { Question } from "@/types";

/** q577 使用貸借の成立と当事者の死亡(民法593条・594条・597条)。Issue #1196 */
export const shiyouTaishaku5: Question = {
  id: "q577",
  topicId: "q67",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q577 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "使用貸借の成立と当事者の死亡",
  law: "民法593条・594条・597条",
  scenario:
    "Aが所有する甲建物をBに無償で貸す使用貸借に関して、次の記述を判定せよ。",
  lesson: [
    "成立と用法。使用貸借は、物を引き渡すことと、無償で使用して返すことを約することで効力が生じる(593条)。借主は定まった用法に従い、貸主の承諾がなければ第三者に使わせられない(594条1項・2項)。",
    "終了。期間の定めがあれば満了で終了し、借主の死亡でも終了する(597条)。",
  ],
  choices: [
    {
      segments: [
        "使用貸借は、当事者の一方がある物を引き渡すことを約し、相手方が無償で使用及び収益をして返還をすることを約することで、効力を生ずる。",
      ],
      correct: true,
      reasons: [
        { text: "合意だけで成立する契約だから", correct: true },
        { text: "物を引き渡すまで成立しないから", correct: false },
        { text: "書面がないと成立しないから", correct: false },
      ],
      explanation:
        "その通り(593条)。",
    },
    {
      segments: [
        "Bが死亡した場合でも、甲建物の使用貸借は終了せず、",
        "Bの相続人が借主の地位を承継する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "使用貸借は、借主の死亡で終了するから", correct: true },
        { text: "貸主の死亡で終了するから", correct: false },
        { text: "相続人が当然に承継するから", correct: false },
      ],
      explanation:
        "誤り。借主の死亡によって終了します(597条3項)。",
    },
    {
      segments: [
        "Bは、Aの承諾がなくても、",
        "甲建物を第三者Cに使用させることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "貸主の承諾が必要だから", correct: true },
        { text: "無償なら誰でも使わせられるから", correct: false },
        { text: "用法に違反しなければ自由だから", correct: false },
      ],
      explanation:
        "誤り。第三者に使用させるには承諾が必要です(594条2項)。",
    },
    {
      segments: [
        "当事者が使用貸借の期間を定めた場合、",
        "期間が満了しても、貸主が解除の意思表示をするまで使用貸借は終了しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "期間の満了で終了するから", correct: true },
        { text: "解除の通知が必要だから", correct: false },
        { text: "満了後1か月で終了するから", correct: false },
      ],
      explanation:
        "誤り。期間の満了によって終了します(597条1項)。",
    },
  ],
};
