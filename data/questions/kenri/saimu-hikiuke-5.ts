import type { Question } from "@/types";

/** q661 債務引受(民法470条・472条・472条の2)。Issue #1302 */
export const saimuHikiuke5: Question = {
  id: "q661",
  topicId: "q206",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q661 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "債務引受",
  law: "民法470条・472条・472条の2",
  scenario:
    "債務者Bが債権者Aに負う債務を、Cが引き受ける場合に関して判定せよ。",
  lesson: [
    "併存的引受。引受人は債務者と連帯して同じ内容の債務を負う。AとCの契約か、BとCの契約とAの承諾による(470条)。",
    "免責的引受。債務者は債務を免れる。AとCの契約はAがBへ通知した時に効力を生じ、引受人は抗弁を主張できる(472条・472条の2)。",
  ],
  choices: [
    {
      segments: [
        "併存的債務引受をしたCは、Bと連帯して、BがAに対して負担する債務と同一の内容の債務を負う。",
      ],
      correct: true,
      reasons: [
        { text: "併存的引受人は連帯して同一の債務を負うから", correct: true },
        { text: "引受人だけが債務を負うから", correct: false },
        { text: "Bの債務の半額だけを負うから", correct: false },
      ],
      explanation:
        "引受人は債務者と連帯して、同じ内容の債務を負います。根拠: 470条1項",
    },
    {
      segments: [
        "併存的債務引受は、",
        "Aと引受人Cとの契約だけでは、することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "債権者と引受人の契約でできるから", correct: true },
        { text: "併存的引受は債務者の同意がないとできないから", correct: false },
        { text: "併存的引受は裁判所の関与が必要だから", correct: false },
      ],
      explanation:
        "債権者と引受人の契約だけで、併存的引受ができます。根拠: 470条2項",
    },
    {
      segments: [
        "免責的債務引受は、AとCとの契約でする場合、",
        "Aが契約をしただけで、Bに通知しなくても直ちに効力を生ずる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "Aが債務者に通知した時に効力を生ずるから", correct: true },
        { text: "債務者の書面の同意が必要だから", correct: false },
        { text: "契約後に裁判所へ届け出て効力が出るから", correct: false },
      ],
      explanation:
        "債権者と引受人の契約は、債務者への通知で効力が出ます。根拠: 472条2項",
    },
    {
      segments: [
        "免責的債務引受をしたCは、その引受けが効力を生じた時にBがAに主張できた抗弁があっても、",
        "Aに対してその抗弁を主張することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "引受人は債務者の抗弁をもって対抗できるから", correct: true },
        { text: "抗弁は債務者だけに認められるから", correct: false },
        { text: "免責的引受では抗弁は消えるから", correct: false },
      ],
      explanation:
        "引受人は、効力発生時の債務者の抗弁を使えます。根拠: 472条の2第1項",
    },
  ],
};
