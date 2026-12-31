import type { Question } from "@/types";

/** q542 寄託(返還の場所と通知・損害)(民法660条・661条・664条・666条)。Issue #1096 */
export const kitaku4: Question = {
  id: "q542",
  topicId: "q280",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q542 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "寄託(返還の場所と通知・損害)",
  law: "民法660条・661条・664条・666条",
  scenario:
    "AがBに物を預けた場合について、次の記述を判定せよ。",
  lesson: [
    "返還と通知。返還は保管すべき場所で。正当な事由で保管場所を変えたときは、現在の場所で返還できる(664条)。第三者が訴えや差押えをしたときは、受寄者は遅滞なく寄託者に通知する(660条1項)。",
    "消費寄託と損害。消費できる寄託では、同じ種類・品質・数量の物で返す(666条1項)。寄託物の性質や瑕疵の損害は寄託者が賠償するが、過失なく知らなかったときや受寄者が知っていたときは別(661条)。",
  ],
  choices: [
    {
      segments: [
        "寄託物の返還は、その保管をすべき場所でしなければならないが、Bが正当な事由によって保管する場所を変更したときは、その現在の場所で返還をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "正当な事由による変更後は、現在の場所で返せるから", correct: true },
        { text: "常にAの住所で返すから", correct: false },
        { text: "常に当初の場所で返すから", correct: false },
      ],
      explanation:
        "その通り(664条)。",
    },
    {
      segments: [
        "寄託物について権利を主張する第三者がBに対して訴えを提起したときは、Bは、Aが既に知っている場合を除き、遅滞なくその事実をAに通知しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "受寄者には通知の義務があるから", correct: true },
        { text: "通知は不要だから", correct: false },
        { text: "第三者が通知するから", correct: false },
      ],
      explanation:
        "その通り(660条1項)。",
    },
    {
      segments: [
        "Bが契約により寄託物を消費することができる場合には、Bは、寄託された物と種類、品質及び数量の同じ物をもって返還しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "消費寄託は同種の物を返すから", correct: true },
        { text: "同じ物そのものを返すから", correct: false },
        { text: "金銭で返すから", correct: false },
      ],
      explanation:
        "その通り(666条1項)。",
    },
    {
      segments: [
        "寄託物の瑕疵によってBに損害が生じた場合、Aが過失なくその瑕疵を知らなかったときでも、",
        "Aは、その損害を賠償しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "過失なく知らなかったAは、賠償しないから", correct: true },
        { text: "寄託者は、常に賠償するから", correct: false },
        { text: "瑕疵の損害は、受寄者が負うから", correct: false },
      ],
      explanation:
        "誤り。過失なく知らなかったときは、賠償の責任を負いません(661条ただし書)。",
    },
  ],
};
