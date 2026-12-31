import type { Question } from "@/types";

/** q554 意思表示(心裡留保と錯誤の要件)(民法93条・95条)。Issue #1196 */
export const ishiHyouji4: Question = {
  id: "q554",
  topicId: "q18",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q554 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "意思表示(心裡留保と錯誤の要件)",
  law: "民法93条・95条",
  scenario:
    "意思表示の効力に関して、次の記述を判定せよ。",
  lesson: [
    "心裡留保。真意でないと知ってした意思表示も原則有効。相手方がそれを知り、又は知ることができたときは無効(93条1項)。この無効は善意の第三者に対抗できない(2項)。",
    "錯誤。基礎とした事情の錯誤による取消しは、その事情が法律行為の基礎と表示されていたときに限る(95条2項)。表意者に重大な過失があると原則取り消せないが、相手方が同一の錯誤に陥っていたときなどは別(3項)。",
  ],
  choices: [
    {
      segments: [
        "表意者が、真意ではないことを知りながらした意思表示は、",
        "原則として無効である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "原則として、効力を妨げられないから", correct: true },
        { text: "心裡留保は、常に取消しの対象だから", correct: false },
        { text: "意思表示は、すべて書面が必要だから", correct: false },
      ],
      explanation:
        "誤り。原則として有効です(93条1項本文)。",
    },
    {
      segments: [
        "心裡留保による意思表示が無効となる場合でも、その無効は、善意の第三者に対抗することができない。",
      ],
      correct: true,
      reasons: [
        { text: "善意の第三者は保護されるから", correct: true },
        { text: "無効は、誰にでも対抗できるから", correct: false },
        { text: "第三者は、善意無過失でも保護されないから", correct: false },
      ],
      explanation:
        "その通り(93条2項)。",
    },
    {
      segments: [
        "表意者が法律行為の基礎とした事情についての錯誤は、",
        "その事情が基礎とされていることが表示されていなくても、取り消すことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "基礎とされていることの表示が必要だから", correct: true },
        { text: "事情の錯誤は、一切取り消せないから", correct: false },
        { text: "事情の錯誤は、当然に無効だから", correct: false },
      ],
      explanation:
        "誤り。表示されていたときに限り取り消せます(95条2項)。",
    },
    {
      segments: [
        "錯誤が表意者の重大な過失による場合、相手方が表意者と同一の錯誤に陥っていたときでも、",
        "表意者は、意思表示を取り消すことができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "同一の錯誤のときは、取り消せるから", correct: true },
        { text: "重大な過失があれば、常に取り消せないから", correct: false },
        { text: "錯誤は、すべて当然に無効だから", correct: false },
      ],
      explanation:
        "誤り。相手方が同一の錯誤に陥っていたときは、取り消せます(95条3項2号)。",
    },
  ],
};
