import type { Question } from "@/types";

/** q482 利益相反(後見人と代理人)(民法826条・860条・108条)。Issue #1096 */
export const shinkenRiekiSouhan3: Question = {
  id: "q482",
  topicId: "q282",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q482 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "利益相反(後見人と代理人)",
  law: "民法826条・860条・108条",
  scenario:
    "利益が相反する行為について、次の記述を判定せよ。",
  lesson: [
    "親権者と後見人。親権者と子の利益が相反する行為は、子のために特別代理人の選任を家庭裁判所に請求する(826条1項)。この規定は後見人にも準用されるが、後見監督人がある場合は別(860条)。",
    "代理人一般。自己契約や双方代理は無権代理とみなすが、債務の履行と本人があらかじめ許諾した行為は別(108条1項)。それ以外の利益相反行為も、本人の許諾がなければ無権代理とみなす(108条2項)。",
  ],
  choices: [
    {
      segments: [
        "後見監督人がある場合には、後見人と被後見人との利益が相反する行為について、特別代理人の選任を請求する規定は準用されない。",
      ],
      correct: true,
      reasons: [
        { text: "後見監督人がいれば、準用しないとされているから", correct: true },
        { text: "後見人には、利益相反の規定が一切ないから", correct: false },
        { text: "後見監督人がいても、必ず特別代理人が必要だから", correct: false },
      ],
      explanation:
        "その通り(860条ただし書)。",
    },
    {
      segments: [
        "後見監督人がない場合、後見人は、被後見人との利益が相反する行為であっても、",
        "特別代理人の選任を請求する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "後見監督人がなければ、826条が準用されるから", correct: true },
        { text: "後見人は、利益相反行為を自由にできるから", correct: false },
        { text: "後見人は、そもそも代理権を持たないから", correct: false },
      ],
      explanation:
        "誤り。請求が必要です(860条・826条1項)。",
    },
    {
      segments: [
        "同一の法律行為について当事者双方の代理人としてした行為は、本人があらかじめ許諾していても、",
        "代理権を有しない者がした行為とみなされる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "本人があらかじめ許諾した行為は、例外だから", correct: true },
        { text: "双方代理は、許諾があれば当然に無効になるから", correct: false },
        { text: "双方代理は、常に有効な代理行為になるから", correct: false },
      ],
      explanation:
        "誤り。許諾があれば別です(108条1項ただし書)。",
    },
    {
      segments: [
        "代理人と本人との利益が相反する行為(自己契約・双方代理を除く。)は、本人の許諾がなくても、",
        "有効な代理行為として本人に効力が生ずる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "利益相反行為も、無権代理とみなされるから", correct: true },
        { text: "利益相反行為は、裁判所の許可があれば足りるから", correct: false },
        { text: "108条は、自己契約と双方代理にしか適用されないから", correct: false },
      ],
      explanation:
        "誤り。無権代理とみなされます(108条2項)。",
    },
  ],
};
