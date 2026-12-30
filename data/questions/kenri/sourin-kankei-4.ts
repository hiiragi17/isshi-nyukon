import type { Question } from "@/types";

/** q460 相隣関係(隣地使用と竹木の枝)(民法209条・233条)。Issue #1096 */
export const sourinKankei4: Question = {
  id: "q460",
  topicId: "q125",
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
  topic: "相隣関係(隣地使用と竹木の枝)",
  law: "民法209条・233条",
  scenario:
    "相隣関係について、次の記述を判定せよ。",
  lesson: [
    "隣地の使用。一定の目的に必要な範囲で隣地を使えるが、住家には居住者の承諾なしに立ち入れない(209条1項)。目的・日時・場所・方法は、あらかじめ所有者と使用者に通知する。事前の通知が困難なときは、使用開始後、遅滞なく通知すれば足りる(同条3項)。",
    "越えた枝。まず竹木の所有者に切らせる。催告しても相当の期間内に切らないとき、所有者や所在が分からないとき、急迫の事情があるときは自分で切れる(233条1項・3項)。竹木が共有なら、各共有者が枝を切り取れる(同条2項)。",
  ],
  choices: [
    {
      segments: [
        "隣地の竹木の枝が境界線を越える場合において、竹木の所有者を知ることができないときは、土地の所有者は、その枝を切り取ることができる。",
      ],
      correct: true,
      reasons: [
        { text: "所有者が分からなければ、自分で切れるから", correct: true },
        { text: "越えた枝は、どんな場合も自分では切れないから", correct: false },
        { text: "切り取るには、必ず裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "その通り(233条3項2号)。",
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
        "境界線を越えて枝を伸ばしている隣地の竹木が数人の共有に属する場合、竹木の各共有者は、",
        "他の共有者全員の同意がなければ、その枝を切り取ることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "共有の竹木の枝は、各共有者が切り取れるから", correct: true },
        { text: "共有の竹木の枝は、誰も切り取れないから", correct: false },
        { text: "切り取れるのは、持分が過半数の共有者だけだから", correct: false },
      ],
      explanation:
        "誤り。各共有者が切り取れます(233条2項)。",
    },
    {
      segments: [
        "隣地を使用する者は、あらかじめ通知することが困難なときでも、",
        "使用を開始する前に通知をしなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "事前の通知が困難なら、使用開始後の遅滞ない通知で足りるから", correct: true },
        { text: "隣地の使用には、通知は一切不要だから", correct: false },
        { text: "通知の代わりに、裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "誤り。後からの通知で足ります(209条3項ただし書)。",
    },
  ],
};
