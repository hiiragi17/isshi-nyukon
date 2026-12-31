import type { Question } from "@/types";

/** q486 設備の設置権(要件と場所・譲渡による場合)(民法209条・213条の2・213条の3)。Issue #1096 */
export const setsubiSecchiken3: Question = {
  id: "q486",
  topicId: "q127",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q486 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "設備の設置権(要件と場所・譲渡による場合)",
  law: "民法209条・213条の2・213条の3",
  scenario:
    "土地の所有者Aが、水道水の供給を受けるために他の土地や他人の設備を利用する場合などについて、次の記述を判定せよ。",
  lesson: [
    "要件と場所。設置や使用ができるのは、そうしなければ供給を受けられないときに、必要な範囲内でだけ。場所と方法は、相手の土地や設備の損害が最も少ないものを選ぶ(213条の2第1項・2項)。",
    "住家と譲渡。設置のための土地使用でも、住家への立入りは居住者の承諾が要る(213条の2第4項・209条1項ただし書)。一部の譲渡で供給を受けられない土地が生じた場合は、分割の場合の規定が準用される(213条の3第2項)。",
  ],
  choices: [
    {
      segments: [
        "Aが他人の所有する設備を使用する場合、使用の場所及び方法は、その設備のために損害が最も少ないものを選ばなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "他人の設備への損害を、最小にする必要があるから", correct: true },
        { text: "Aに最も便利な場所を、自由に選べるから", correct: false },
        { text: "場所と方法は、裁判所だけが決めるから", correct: false },
      ],
      explanation:
        "その通り(213条の2第2項)。",
    },
    {
      segments: [
        "Aは、他の土地に設備を設置するためにその土地を使用する場合であっても、住家については、居住者の承諾がなければ、立ち入ることはできない。",
      ],
      correct: true,
      reasons: [
        { text: "住家への立入りには、居住者の承諾が要るから", correct: true },
        { text: "設備の設置権があれば、住家にも自由に入れるから", correct: false },
        { text: "裁判所の許可があれば、承諾は要らないから", correct: false },
      ],
      explanation:
        "その通り(213条の2第4項・209条1項ただし書)。",
    },
    {
      segments: [
        "土地の所有者がその土地の一部を譲り渡したことにより、設備を設置しなければ水道水の供給を受けることができない土地が生じた場合には、分割の場合の規定が準用される。",
      ],
      correct: true,
      reasons: [
        { text: "一部の譲渡は、分割の場合と同じに扱うから", correct: true },
        { text: "譲渡した場合は、設置権がなくなるから", correct: false },
        { text: "譲渡の場合は、どの土地にも自由に設置できるから", correct: false },
      ],
      explanation:
        "その通り(213条の3第2項)。",
    },
    {
      segments: [
        "Aは、他の土地に設備を設置しなくても水道水の供給を受けることができる場合でも、",
        "費用が安くなるときは、他の土地に設備を設置することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "設置しなければ供給を受けられないことが要件だから", correct: true },
        { text: "設備の設置は、どんな場合も承諾が要るから", correct: false },
        { text: "他の土地への設置は、一切認められないから", correct: false },
      ],
      explanation:
        "誤り。できません(213条の2第1項)。",
    },
  ],
};
