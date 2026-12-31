import type { Question } from "@/types";

/** q656 危険負担・同時履行の抗弁(契約総論)(民法533条・536条・567条)。Issue #1302 */
export const kikenFutan5: Question = {
  id: "q656",
  topicId: "q61",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q656 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "危険負担・同時履行の抗弁(契約総論)",
  law: "民法533条・536条・567条",
  scenario:
    "売主Aは、買主Bに甲建物を売った。同時履行の抗弁と危険負担に関して判定せよ。",
  lesson: [
    "同時履行。双務契約の一方は、相手が提供するまで自分の履行を拒める。相手の債務が弁済期にないときは除く(533条)。",
    "危険負担。双方に責任のない不能では代金を拒める。引渡し後の滅失や受領拒否後の滅失では拒めない(536条1項・567条)。",
  ],
  choices: [
    {
      segments: [
        "AとBの双方の債務が弁済期にある場合、Aは、Bが代金の支払を提供するまで、甲建物の引渡しを拒むことができる。",
      ],
      correct: true,
      reasons: [
        { text: "双務契約では同時履行を主張できるから", correct: true },
        { text: "引渡しは常に先に行う必要があるから", correct: false },
        { text: "代金を受け取るまで拒むのは裁判でしかできないから", correct: false },
      ],
      explanation:
        "双方が弁済期なら、相手の提供があるまで拒めます。根拠: 533条",
    },
    {
      segments: [
        "Aの引渡し前に、A・B双方の責めに帰することができない事由で甲建物が滅失した場合、",
        "Bは、代金の支払を拒むことができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "危険負担により債権者は反対給付を拒めるから", correct: true },
        { text: "引渡し前でも危険は買主に移るから", correct: false },
        { text: "契約は当然に無効になるから", correct: false },
      ],
      explanation:
        "双方に責任がない不能なら、買主は代金を拒めます。根拠: 536条1項",
    },
    {
      segments: [
        "Bの責めに帰すべき事由で甲建物の引渡しができなくなった場合、",
        "Aは、引渡し債務を免れたことで利益を得ていても、その利益をBに返す必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "債務を免れて得た利益は債権者に償還するから", correct: true },
        { text: "利益の償還は不法行為に限られるから", correct: false },
        { text: "代金を受け取れないので利益は考えないから", correct: false },
      ],
      explanation:
        "Bの責任なら代金は請求できますが、浮いた費用は返します。根拠: 536条2項",
    },
    {
      segments: [
        "AがBに甲建物を引き渡した後、A・B双方の責めに帰することができない事由で甲建物が滅失した場合、Bは、",
        "滅失を理由に、代金の支払を拒むことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "引渡し後の滅失では代金の支払を拒めないから", correct: true },
        { text: "引渡し後でも危険は売主に残るから", correct: false },
        { text: "滅失なら当然に契約が消滅するから", correct: false },
      ],
      explanation:
        "引き渡した後の危険は買主が負うので、代金は拒めません。根拠: 567条1項",
    },
  ],
};
