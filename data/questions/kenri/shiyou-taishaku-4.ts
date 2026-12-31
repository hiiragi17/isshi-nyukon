import type { Question } from "@/types";

/** q519 使用貸借(用法と費用・担保)(民法594条・595条・596条・600条)。Issue #1096 */
export const shiyouTaishaku4: Question = {
  id: "q519",
  topicId: "q67",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q519 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "使用貸借(用法と費用・担保)",
  law: "民法594条・595条・596条・600条",
  scenario:
    "AがBに物を無償で貸した使用貸借について、次の記述を判定せよ。",
  lesson: [
    "用法と費用。借主は、定まった用法に従って使う(594条1項)。通常の必要費は、借主が負担する(595条1項)。違反すれば貸主は解除できる(594条3項)。",
    "担保と時効。贈与の担保に関する規定を準用する(596条)。用法違反の損害賠償などは返還から1年以内に請求し、その損害賠償は返還から1年までは時効が完成しない(600条)。",
  ],
  choices: [
    {
      segments: [
        "Bが、契約又は目的物の性質によって定まった用法に違反して使用をしたときは、Aは、契約の解除をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "用法違反は、解除の事由だから", correct: true },
        { text: "用法違反では、損害賠償しかできないから", correct: false },
        { text: "解除には、家庭裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "その通り(594条1項・3項)。",
    },
    {
      segments: [
        "契約の本旨に反する使用又は収益による損害の賠償請求権は、Aが返還を受けた時から1年を経過するまでの間は、時効は、完成しない。",
      ],
      correct: true,
      reasons: [
        { text: "返還から1年は、時効が完成しないから", correct: true },
        { text: "返還前に、時効が完成することがあるから", correct: false },
        { text: "時効の猶予は、返還から5年だから", correct: false },
      ],
      explanation:
        "その通り(600条2項)。",
    },
    {
      segments: [
        "使用貸借の目的物の不適合については、贈与者の引渡し等の義務に関する規定が準用される。",
      ],
      correct: true,
      reasons: [
        { text: "贈与の担保の規定を準用するから", correct: true },
        { text: "使用貸借には、売買の担保の規定を準用するから", correct: false },
        { text: "無償なので、担保の規定はないから", correct: false },
      ],
      explanation:
        "その通り(596条・551条)。",
    },
    {
      segments: [
        "借用物の通常の必要費は、",
        "特約がなければ、貸主が負担する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "通常の必要費は、借主の負担だから", correct: true },
        { text: "必要費は、すべて折半するから", correct: false },
        { text: "必要費は、誰も負担しないから", correct: false },
      ],
      explanation:
        "誤り。借主が負担します(595条1項)。",
    },
  ],
};
