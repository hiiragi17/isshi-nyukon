import type { Question } from "@/types";

/** q445 債務不履行と解除(民法413条の2・416条・418条・420条)。Issue #848 */
export const saimuFurikou3: Question = {
  id: "q445",
  topicId: "q41",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「q445〜q449 は、これまでと同じく原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージしてください。子イシューは #1096 の下に作ってください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q445 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "債務不履行と解除",
  law: "民法413条の2・416条・418条・420条",
  scenario:
    "AとBが結んだ契約で債務の不履行が問題となっている場合について、次の記述を判定せよ。",
  lesson: [
    "不能と予定額。遅滞中に、双方の責めに帰せない事由で履行不能となったら、債務者の責任とみなす(413条の2第1項)。賠償額の予定をしても、履行の請求や解除はできる(420条2項)。",
    "賠償の範囲。特別の事情による損害も、当事者がその事情を予見すべきであったときは請求できる(416条2項)。債権者の過失は、裁判所が考慮する(418条)。",
  ],
  choices: [
    {
      segments: [
        "債務者がその債務について遅滞の責任を負っている間に、当事者双方の責めに帰することができない事由によって履行が不能となったときは、その履行の不能は、債務者の責めに帰すべき事由によるものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "遅滞中の履行不能は、債務者の責任とみなすから", correct: true },
        { text: "双方に責任がなければ、常に債務者は免責されるから", correct: false },
        { text: "遅滞中の不能は、債権者の責任とみなすから", correct: false },
      ],
      explanation:
        "その通り(413条の2第1項)。",
    },
    {
      segments: [
        "債務の不履行について損害賠償の額を予定した場合、債権者は、",
        "契約を解除することができなくなる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "賠償額の予定は、解除権の行使を妨げないから", correct: true },
        { text: "予定をすると、解除に代えて賠償だけになるから", correct: false },
        { text: "解除には、債務者の同意が必要になるから", correct: false },
      ],
      explanation:
        "誤り。解除できます(420条2項)。",
    },
    {
      segments: [
        "特別の事情によって生じた損害は、当事者がその事情を予見すべきであった場合でも、",
        "債権者は、その賠償を請求することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "予見すべきであった事情の損害は、請求できるから", correct: true },
        { text: "賠償の対象は、通常生ずべき損害に限られるから", correct: false },
        { text: "実際に予見していた場合だけ、請求できるから", correct: false },
      ],
      explanation:
        "誤り。請求できます(416条2項)。",
    },
    {
      segments: [
        "債務の不履行に関して債権者に過失があった場合でも、裁判所は、",
        "これを考慮して損害賠償の責任や額を定めることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "債権者の過失は、裁判所が考慮するから", correct: true },
        { text: "過失相殺は、不法行為だけの制度だから", correct: false },
        { text: "当事者が主張しても、額は変えられないから", correct: false },
      ],
      explanation:
        "誤り。考慮して定めます(418条)。",
    },
  ],
};
