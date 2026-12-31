import type { Question } from "@/types";

/** q610 対抗要件(不動産の登記・動産の引渡し・相続)(民法177条・178条・899条の2)。Issue #1196 */
export const nijuuJouto5: Question = {
  id: "q610",
  topicId: "q1",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q610 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "対抗要件(不動産の登記・動産の引渡し・相続)",
  law: "民法177条・178条・899条の2",
  scenario:
    "物権の変動の対抗要件に関して、次の記述を判定せよ。",
  lesson: [
    "対抗要件。不動産の物権の得喪や変更は、登記をしなければ第三者に対抗できない(177条)。動産の物権の譲渡は、引渡しがなければ第三者に対抗できない(178条)。",
    "相続。相続による権利の承継は、法定相続分を超える部分については、登記などの対抗要件を備えなければ第三者に対抗できない(899条の2第1項)。",
  ],
  choices: [
    {
      segments: [
        "相続人Bが遺言により甲土地の全部を承継した場合、Bは、法定相続分を超える部分については、登記を備えなければ第三者に対抗することができない。",
      ],
      correct: true,
      reasons: [
        { text: "法定相続分を超える部分は対抗要件が要るから", correct: true },
        { text: "相続は登記なしで全部対抗できるから", correct: false },
        { text: "遺言があれば登記は不要だから", correct: false },
      ],
      explanation:
        "その通り(899条の2第1項)。",
    },
    {
      segments: [
        "Aが所有する動産をBに譲渡した場合、Bは、引渡しを受けなければ、その譲渡を第三者に対抗することができない。",
      ],
      correct: true,
      reasons: [
        { text: "動産の対抗要件は引渡しだから", correct: true },
        { text: "契約があれば対抗できるから", correct: false },
        { text: "登記が必要だから", correct: false },
      ],
      explanation:
        "その通り(178条)。",
    },
    {
      segments: [
        "AがBに甲土地を売った場合、Bは、所有権の移転の登記をしなければ、その取得を第三者に対抗することができない。",
      ],
      correct: true,
      reasons: [
        { text: "不動産の物権変動は登記が対抗要件だから", correct: true },
        { text: "引渡しで足りるから", correct: false },
        { text: "契約書があれば足りるから", correct: false },
      ],
      explanation:
        "その通り(177条)。",
    },
    {
      segments: [
        "Bが相続により甲土地を取得した場合でも、法定相続分に相当する部分については、",
        "登記がなければ、第三者に対抗することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "法定相続分の部分は登記がなくても対抗できるから", correct: true },
        { text: "相続はすべて登記が要るから", correct: false },
        { text: "遺産分割が済むまで対抗できないから", correct: false },
      ],
      explanation:
        "誤り。対抗要件が必要なのは、法定相続分を超える部分です(899条の2第1項)。",
    },
  ],
};
