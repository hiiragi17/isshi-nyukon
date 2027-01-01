import type { Question } from "@/types";

/** q741 選択債権(民法406条〜411条)。Issue #1408 */
export const sentakuSaiken5: Question = {
  id: "q741",
  topicId: "q344",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「続けてください」(2027-01-01。q730 以降の20問を続けるかの問いへの返事)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q741 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "選択債権",
  law: "民法406条〜411条",
  scenario:
    "AがBに甲か乙のどちらかを引き渡す選択債権に関して判定せよ。",
  lesson: [
    "選択権は原則として債務者(406条)。意思表示は相手方の承諾なしに撤回できない(407条2項)。",
  ],
  choices: [
    {
      segments: [
        "選択権は、別段の定めがなければAに属する。",
      ],
      correct: true,
      reasons: [
        { text: "選択権は債務者にあるから", correct: true },
        { text: "選択権は債権者にあるから", correct: false },
        { text: "裁判所が決めるから", correct: false },
      ],
      explanation:
        "定めがなければ、選ぶのは債務者です。根拠: 406条",
    },
    {
      segments: [
        "Aが選択の意思表示をした後は、Bの承諾がなければ撤回できない。",
      ],
      correct: true,
      reasons: [
        { text: "撤回には相手方の承諾が必要だから", correct: true },
        { text: "到達前後を問わず自由に撤回できるから", correct: false },
        { text: "選択は撤回できず承諾があっても無効だから", correct: false },
      ],
      explanation:
        "意思表示の撤回には、相手方の承諾がいります。根拠: 407条2項",
    },
    {
      segments: [
        "甲の引渡しが、選択権を有するAの過失で不能になったときは、債権は乙について存在する。",
      ],
      correct: true,
      reasons: [
        { text: "過失のある選択権者は残ったものに限られるから", correct: true },
        { text: "Aは甲の代金を払えば足りるから", correct: false },
        { text: "債権全体が消滅するから", correct: false },
      ],
      explanation:
        "選択権者の過失で不能になれば、残った給付が目的になります。根拠: 410条",
    },
    {
      segments: [
        "Aがした選択は、",
        "選択の時から将来に向かってのみ効力を生ずる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "選択は債権の発生の時にさかのぼるから", correct: true },
        { text: "引渡しの時に効力が生じるから", correct: false },
        { text: "裁判所の確認の時に生じるから", correct: false },
      ],
      explanation:
        "選択の効力は債権の発生時にさかのぼります。第三者の権利は害せません。根拠: 411条",
    },
  ],
};
