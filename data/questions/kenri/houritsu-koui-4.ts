import type { Question } from "@/types";

/** q557 法律行為(公序良俗と原状回復)(民法90条・121条の2)。Issue #1196 */
export const houritsuKoui4: Question = {
  id: "q557",
  topicId: "q205",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q557 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "法律行為(公序良俗と原状回復)",
  law: "民法90条・121条の2",
  scenario:
    "法律行為の効力と原状回復に関して、次の記述を判定せよ。",
  lesson: [
    "公序良俗。公の秩序又は善良の風俗に反する法律行為は無効(90条)。",
    "原状回復。無効な行為に基づく債務の履行として給付を受けた者は、原状に復させる義務を負う(121条の2第1項)。無効な無償行為で、受領の時に無効(取り消せること)を知らなかった者と、行為の時に意思能力がなかった者や制限行為能力者は、現存利益の限度で返還する(2項・3項)。",
  ],
  choices: [
    {
      segments: [
        "公の秩序又は善良の風俗に反する法律行為は、無効である。",
      ],
      correct: true,
      reasons: [
        { text: "公序良俗に反する行為は無効だから", correct: true },
        { text: "取り消すまでは有効だから", correct: false },
        { text: "当事者が追認すれば有効になるから", correct: false },
      ],
      explanation:
        "その通り(90条)。",
    },
    {
      segments: [
        "無効な行為に基づく債務の履行として給付を受けた者は、原則として、相手方を原状に復させる義務を負う。",
      ],
      correct: true,
      reasons: [
        { text: "原状回復の義務を負うから", correct: true },
        { text: "給付を返す義務は、一切ないから", correct: false },
        { text: "現に利益がある限度に、常に限られるから", correct: false },
      ],
      explanation:
        "その通り(121条の2第1項)。",
    },
    {
      segments: [
        "契約をした時に制限行為能力者であった者は、その契約が取り消された場合、現に利益を受けている限度で返還の義務を負う。",
      ],
      correct: true,
      reasons: [
        { text: "制限行為能力者は、現存利益の限度だから", correct: true },
        { text: "給付の全部を返すから", correct: false },
        { text: "返還の義務がないから", correct: false },
      ],
      explanation:
        "その通り(121条・121条の2第3項)。",
    },
    {
      segments: [
        "売買契約が無効である場合、給付を受けた当時その無効を知らなかった買主は、",
        "売買でも、現に利益を受けている限度で返還すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "この限度になるのは、無償行為の場合だから", correct: true },
        { text: "知らなければ、返還の義務がないから", correct: false },
        { text: "知らなくても、利息を付けて返すから", correct: false },
      ],
      explanation:
        "誤り。善意による現存利益の限度は、無効な無償行為の場合です(121条の2第2項)。",
    },
  ],
};
