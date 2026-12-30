import type { Question } from "@/types";

/** q460 相隣関係(隣地使用・竹木・境界付近の建築)(民法209条・233条・234条)。Issue #1096 */
export const setsubiSecchiken3: Question = {
  id: "q460",
  topicId: "q127",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「今日（12/30、日本時間の24時まで）は、q455〜q459（PR #1114）のあとも、返事を待たずに5問ずつ続けて進めてください。各回とも原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージします。子イシューは #1096 の下に作ってください。24時を過ぎたら新しい5問は始めないでください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q460 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "相隣関係(隣地使用・竹木・境界付近の建築)",
  law: "民法209条・233条・234条",
  scenario:
    "相隣関係について、次の記述を判定せよ。境界付近の建築について、異なる慣習はないものとする。",
  lesson: [
    "隣地と竹木。一定の目的に必要な範囲で隣地を使えるが、住家には居住者の承諾なしに立ち入れない(209条1項)。越えた枝は、まず所有者に切らせる。催告しても相当の期間内に切らないとき、所有者や所在が分からないとき、急迫の事情があるときは自分で切れる。根は自分で切れる(233条)。",
    "建築の距離。建物は、境界線から50cm以上の距離を保って築造する(234条1項)。これと異なる慣習があれば、慣習に従う(236条)。",
  ],
  choices: [
    {
      segments: [
        "隣地の竹木の枝が境界線を越える場合、竹木の所有者に枝を切除するよう催告したのに、相当の期間内に切除しないときは、土地の所有者は、その枝を切り取ることができる。",
      ],
      correct: true,
      reasons: [
        { text: "催告しても相当の期間内に切らなければ、自分で切れるから", correct: true },
        { text: "越えた枝は、どんな場合も自分では切れないから", correct: false },
        { text: "切り取るには、必ず裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "その通り(233条3項1号)。",
    },
    {
      segments: [
        "土地の所有者は、境界付近の建物の修繕に必要な範囲内で隣地を使用する場合、",
        "居住者の承諾がなくても、隣地の住家に立ち入ることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "住家への立入りには、居住者の承諾が必要だから", correct: true },
        { text: "隣地の使用そのものが、一切認められないから", correct: false },
        { text: "住家への立入りには、裁判所の許可があれば足りるから", correct: false },
      ],
      explanation:
        "誤り。承諾が必要です(209条1項ただし書)。",
    },
    {
      segments: [
        "建物を築造する場合には、",
        "境界線から1メートル以上の距離を保たなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "境界線から保つ距離は、50cm以上だから", correct: true },
        { text: "建物は、境界線に接して築造しなければならないから", correct: false },
        { text: "距離の定めは、民法にはないから", correct: false },
      ],
      explanation:
        "誤り。50cm以上です(234条1項)。",
    },
    {
      segments: [
        "隣地の竹木の根が境界線を越える場合、土地の所有者は、",
        "竹木の所有者に切除させることができるだけで、自分で切り取ることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "越えた根は、自分で切り取れるから", correct: true },
        { text: "越えた根は、切除を求めることもできないから", correct: false },
        { text: "根を切り取るには、所有者の承諾が必要だから", correct: false },
      ],
      explanation:
        "誤り。切り取れます(233条4項)。",
    },
  ],
};
