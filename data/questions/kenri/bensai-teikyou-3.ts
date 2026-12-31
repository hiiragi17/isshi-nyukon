import type { Question } from "@/types";

/** q502 弁済供託(民法494条・495条・496条・498条)。Issue #1096 */
export const bensaiTeikyou3: Question = {
  id: "q502",
  topicId: "q277",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q502 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "弁済供託",
  law: "民法494条・495条・496条・498条",
  scenario:
    "債務者Aが債権者Bに対する債務について、弁済の目的物を供託する場合について、次の記述を判定せよ。",
  lesson: [
    "供託できる場合と方法。弁済の提供をしてBが受領を拒んだとき、Bが受領できないときは供託でき、その時に債権は消滅する(494条1項)。供託は履行地の供託所にし、遅滞なく通知する(495条1項・3項)。",
    "取戻しと還付。Bが供託を受諾せず、有効とする判決が確定しない間は、Aは取り戻せる(496条1項)。ただし、供託で質権又は抵当権が消滅した場合は取り戻せない(496条2項)。AがBの給付と引換えに弁済すべき場合、Bは、給付をしなければ受け取れない(498条2項)。",
  ],
  choices: [
    {
      segments: [
        "Aが弁済の提供をしたのに、Bが受領を拒んだときは、Aは、弁済の目的物を供託することができ、供託をした時に債権は消滅する。",
      ],
      correct: true,
      reasons: [
        { text: "受領拒否があれば、供託で債権が消滅するから", correct: true },
        { text: "供託しても、債権は消えないから", correct: false },
        { text: "供託には、Bの同意が必要だから", correct: false },
      ],
      explanation:
        "その通り(494条1項1号)。",
    },
    {
      segments: [
        "供託をしたAは、遅滞なく、Bに供託の通知をしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "供託者には、通知の義務があるから", correct: true },
        { text: "通知は、供託所がするから", correct: false },
        { text: "通知は、Bが請求した場合だけ必要だから", correct: false },
      ],
      explanation:
        "その通り(495条3項)。",
    },
    {
      segments: [
        "BがAに給付をすべき立場でもあり、Aが、Bの給付に対して弁済をすべき場合には、Bは、その給付をしなければ、供託物を受け取ることができない。",
      ],
      correct: true,
      reasons: [
        { text: "引き換えの関係なので、給付が必要だから", correct: true },
        { text: "供託されれば、Bは無条件で受け取れるから", correct: false },
        { text: "供託で、引き換えの関係はなくなるから", correct: false },
      ],
      explanation:
        "その通り(498条2項)。",
    },
    {
      segments: [
        "供託によって質権又は抵当権が消滅した場合を除き、Bが供託を受諾せず、供託を有効と宣告した判決も確定していない間であっても、",
        "Aは、供託物を取り戻すことができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "受諾や判決確定までは、取り戻せるから", correct: true },
        { text: "供託は、した瞬間に撤回できなくなるから", correct: false },
        { text: "取り戻すには、Bの承諾が必要だから", correct: false },
      ],
      explanation:
        "誤り。取り戻せます(496条1項)。質権や抵当権が供託で消えた場合は別です(496条2項)。",
    },
  ],
};
