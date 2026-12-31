import type { Question } from "@/types";

/** q616 詐欺・強迫(第三者の詐欺・強迫と取消し)(民法96条・120条・121条)。Issue #1196 */
export const sagiKyouhaku5: Question = {
  id: "q616",
  topicId: "q2",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q616 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "詐欺・強迫(第三者の詐欺・強迫と取消し)",
  law: "民法96条・120条・121条",
  scenario:
    "詐欺や強迫による意思表示に関して、次の記述を判定せよ。",
  lesson: [
    "取消し。詐欺や強迫による意思表示は取り消せる(96条1項)。取り消せるのは、表意者かその代理人や承継人(120条2項)。",
    "第三者の詐欺。相手方への意思表示で第三者が詐欺をしたときは、相手方が知り又は知ることができた場合に限り取り消せる(96条2項)。強迫にはこの制限がない。",
  ],
  choices: [
    {
      segments: [
        "第三者の強迫によりAがBに甲土地を売った場合、Bがその強迫の事実を知らず、知ることもできなかったときでも、Aは、意思表示を取り消すことができる。",
      ],
      correct: true,
      reasons: [
        { text: "第三者の強迫には相手方の認識の要件がないから", correct: true },
        { text: "相手方が善意なら取り消せないから", correct: false },
        { text: "強迫者にしか取り消せないから", correct: false },
      ],
      explanation:
        "その通り(96条1項・2項の反対解釈)。",
    },
    {
      segments: [
        "第三者の詐欺によりAがBに甲土地を売った場合、Bがその事実を知っていたときは、Aは、意思表示を取り消すことができる。",
      ],
      correct: true,
      reasons: [
        { text: "相手方が悪意なら取り消せるから", correct: true },
        { text: "第三者の詐欺は取り消せないから", correct: false },
        { text: "Bが加担していなければだめだから", correct: false },
      ],
      explanation:
        "その通り(96条2項)。",
    },
    {
      segments: [
        "Aの詐欺による意思表示が取り消されると、その行為は、初めから無効であったものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "取消しには遡及効があるから", correct: true },
        { text: "将来に向かって無効になるだけだから", correct: false },
        { text: "裁判が必要だから", correct: false },
      ],
      explanation:
        "その通り(121条)。",
    },
    {
      segments: [
        "Aが強迫されて意思表示をした場合の取消しは、",
        "強迫をした者も、することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "瑕疵ある意思表示をした者らに限るから", correct: true },
        { text: "相手方も取り消せるから", correct: false },
        { text: "利害関係人も取り消せるから", correct: false },
      ],
      explanation:
        "誤り。取り消せるのは、表意者とその代理人や承継人に限られます(120条2項)。",
    },
  ],
};
