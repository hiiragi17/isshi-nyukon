import type { Question } from "@/types";

/** q583 保証人の通知と求償(民法462条・463条)。Issue #1196 */
export const benzaiDaii4: Question = {
  id: "q583",
  topicId: "q292",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q583 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "保証人の通知と求償",
  law: "民法462条・463条",
  scenario:
    "債務者Bの債務をCが保証し、債権者がAである場合に関して、次の記述を判定せよ。",
  lesson: [
    "意思に反する保証。Bの意思に反して保証したCは、Bが現に利益を受けている限度でだけ求償できる(462条2項)。",
    "通知。委託を受けた保証人があらかじめ通知せずに弁済すると、Bは債権者に主張できた事由を保証人にも主張できる(463条1項)。",
  ],
  choices: [
    {
      segments: [
        "CがBの意思に反して保証をした場合、Cは、Bが現に利益を受けている限度においてのみ求償権を有する。",
      ],
      correct: true,
      reasons: [
        { text: "意思に反する保証人は、現存利益の限度だから", correct: true },
        { text: "支出の全額を求償できるから", correct: false },
        { text: "一切求償できないから", correct: false },
      ],
      explanation:
        "その通り(462条2項)。",
    },
    {
      segments: [
        "Bの委託を受けて保証したCが、Bにあらかじめ通知しないで弁済をしたときは、",
        "Bは、Aに対抗できた事由があっても、それをCに対抗することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "事前の通知を怠ると、その事由を対抗されるから", correct: true },
        { text: "通知の有無は影響しないから", correct: false },
        { text: "委託を受けた保証人には何も対抗できないから", correct: false },
      ],
      explanation:
        "誤り。Bは、Aに対抗できた事由をCにも対抗できます(463条1項)。",
    },
    {
      segments: [
        "Bの委託を受けて保証したCがいる場合、Bが弁済をしたことをCに通知することを怠り、Cが善意で弁済をしたときでも、",
        "Cは、自分の弁済を有効であったものとみなすことはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "善意の保証人は有効とみなせるから", correct: true },
        { text: "Bが先に払った以上、Cの弁済は常に無効だから", correct: false },
        { text: "通知の有無は影響しないから", correct: false },
      ],
      explanation:
        "誤り。善意のCは、自分の弁済を有効であったものとみなすことができます(463条2項)。",
    },
    {
      segments: [
        "CがBの意思に反せず、委託も受けずに保証をして弁済した場合、",
        "Cは、Bに対して求償することが一切できない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "委託がなくても求償できる場合があるから", correct: true },
        { text: "委託がないと求償は一切ないから", correct: false },
        { text: "全額と利息を求償できるから", correct: false },
      ],
      explanation:
        "誤り。委託を受けない保証人にも求償権があります(462条1項・459条の2第1項)。",
    },
  ],
};
