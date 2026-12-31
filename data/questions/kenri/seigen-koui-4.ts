import type { Question } from "@/types";

/** q510 制限行為能力者(同意を要する行為)(民法5条・9条・13条・15条)。Issue #1096 */
export const seigenKoui4: Question = {
  id: "q510",
  topicId: "q39",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q510 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "制限行為能力者(同意を要する行為)",
  law: "民法5条・9条・13条・15条",
  scenario:
    "制限行為能力者について、次の記述を判定せよ。",
  lesson: [
    "同意が要る行為。被保佐人は、借財・保証、不動産その他重要な財産の権利の得喪などに保佐人の同意が必要(13条1項)。成年被後見人の行為は取り消せるが、日用品の購入など日常生活の行為は別(9条)。",
    "処分を許した財産と補助。未成年者は、処分を許された財産は自由に処分できる(5条3項)。本人以外の請求で補助開始の審判をするには、本人の同意が必要(15条2項)。",
  ],
  choices: [
    {
      segments: [
        "被保佐人が、借財又は保証をするには、その保佐人の同意を得なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "借財と保証は、同意が必要な行為だから", correct: true },
        { text: "被保佐人は、借財も単独で有効にできるから", correct: false },
        { text: "保証は、家庭裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "その通り(13条1項2号)。",
    },
    {
      segments: [
        "成年被後見人がした日用品の購入その他日常生活に関する行為は、取り消すことができない。",
      ],
      correct: true,
      reasons: [
        { text: "日常生活の行為は、取消しの対象外だから", correct: true },
        { text: "成年被後見人の行為は、すべて無効だから", correct: false },
        { text: "日用品の購入も、後見人の同意があれば取り消せるから", correct: false },
      ],
      explanation:
        "その通り(9条ただし書)。",
    },
    {
      segments: [
        "本人以外の者の請求により補助開始の審判をするには、本人の同意がなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "補助では、本人の同意が要件だから", correct: true },
        { text: "補助は、本人の意思と無関係に開始できるから", correct: false },
        { text: "同意が要るのは、後見開始の審判だから", correct: false },
      ],
      explanation:
        "その通り(15条2項)。",
    },
    {
      segments: [
        "法定代理人が目的を定めないで未成年者に処分を許した財産であっても、",
        "未成年者は、法定代理人の同意を得なければ処分することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "処分を許された財産は、自由に処分できるから", correct: true },
        { text: "未成年者は、財産を一切処分できないから", correct: false },
        { text: "目的を定めないと、許可は無効になるから", correct: false },
      ],
      explanation:
        "誤り。自由に処分できます(5条3項)。",
    },
  ],
};
