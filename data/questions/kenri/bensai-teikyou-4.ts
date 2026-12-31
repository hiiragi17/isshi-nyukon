import type { Question } from "@/types";

/** q582 受領権者としての外観・強制履行と違約金(民法414条・420条・478条)。Issue #1196 */
export const bensaiTeikyou4: Question = {
  id: "q582",
  topicId: "q277",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q582 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "受領権者としての外観・強制履行と違約金",
  law: "民法414条・420条・478条",
  scenario:
    "債権の弁済と不履行に関して、次の記述を判定せよ。",
  lesson: [
    "受領権者の外観。受領権者らしく見える者への弁済は、弁済者が善意でかつ過失がなければ有効(478条)。",
    "履行の強制と違約金。任意に履行しないときは、直接強制や代替執行などを裁判所に請求できる。これは損害賠償の請求を妨げない(414条)。賠償額の予定は履行の請求や解除を妨げない(420条2項)。",
  ],
  choices: [
    {
      segments: [
        "受領権者でない者であって受領権者としての外観を有するものに対してした弁済は、弁済者が善意であり、かつ、過失がなかったときに限り、効力を有する。",
      ],
      correct: true,
      reasons: [
        { text: "善意無過失の弁済者を保護するから", correct: true },
        { text: "外観があれば常に有効だから", correct: false },
        { text: "受領権者以外への弁済は常に無効だから", correct: false },
      ],
      explanation:
        "その通り(478条)。",
    },
    {
      segments: [
        "債務者が任意に債務の履行をしないときに、債権者が直接強制などの方法による履行の強制を請求すると、",
        "損害賠償を請求することはできなくなる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "強制履行は損害賠償を妨げないから", correct: true },
        { text: "どちらかを選ぶ必要があるから", correct: false },
        { text: "損害は必ず消えるから", correct: false },
      ],
      explanation:
        "誤り。履行の強制は損害賠償の請求を妨げません(414条2項)。",
    },
    {
      segments: [
        "当事者が損害賠償の額を予定した場合、",
        "債権者は、契約の解除をすることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "賠償額の予定は解除を妨げないから", correct: true },
        { text: "解除すると予定額が消えるから", correct: false },
        { text: "予定があれば解除できないのが原則だから", correct: false },
      ],
      explanation:
        "誤り。賠償額の予定は解除権の行使を妨げません(420条2項)。",
    },
    {
      segments: [
        "債務者が任意に債務の履行をしないときでも、債権者は、",
        "裁判所に履行の強制を請求することはできず、自ら実力で取り立てるしかない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "裁判所に履行の強制を請求できるから", correct: true },
        { text: "自力救済が原則だから", correct: false },
        { text: "解除するしか方法がないから", correct: false },
      ],
      explanation:
        "誤り。法律の手続で履行の強制を裁判所に請求できます(414条1項)。",
    },
  ],
};
