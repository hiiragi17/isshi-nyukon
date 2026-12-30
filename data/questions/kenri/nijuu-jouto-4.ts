import type { Question } from "@/types";

/** q448 二重譲渡(民法177条・178条・899条の2・不動産登記法5条)。Issue #848 */
export const nijuuJouto4: Question = {
  id: "q448",
  topicId: "q1",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「q445〜q449 は、これまでと同じく原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージしてください。子イシューは #1096 の下に作ってください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q448 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は民法の版。不動産登記法の版は 416AC0000000123_20260401_506AC0000000030。",
  },
  category: "権利関係(民法)",
  topic: "二重譲渡",
  law: "民法177条・178条・899条の2・不動産登記法5条",
  scenario:
    "権利の取得を第三者に対抗できるかについて、次の記述を判定せよ。",
  lesson: [
    "登記と引渡し。不動産の物権変動は登記(177条)、動産の譲渡は引渡し(178条)がなければ第三者に対抗できない。相続で法定相続分を超えて承継した部分も、対抗要件が必要(899条の2第1項)。",
    "主張できない第三者。詐欺や強迫で登記申請を妨げた者や、他人のために登記を申請する義務を負う者は、登記がないことを主張できない。後者は、登記原因の前後による例外がある(不動産登記法5条)。",
  ],
  choices: [
    {
      segments: [
        "AがBに甲土地を売った場合、詐欺又は強迫によってBの登記の申請を妨げた第三者は、Bに登記がないことを主張することができない。",
      ],
      correct: true,
      reasons: [
        { text: "登記申請を妨げた第三者は、登記がないと主張できないから", correct: true },
        { text: "登記がなければ、誰に対しても対抗できないから", correct: false },
        { text: "妨げた者が先に登記をすれば、その者が優先するから", correct: false },
      ],
      explanation:
        "その通り(不動産登記法5条1項)。",
    },
    {
      segments: [
        "AがBに甲土地を売った後、Bのために登記を申請する義務を負うDが、Aから甲土地を買い受けた場合、Dは、",
        "Bに登記がないことを主張することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "他人のために登記申請の義務を負う者は、主張できないから", correct: true },
        { text: "Dも買主なので、登記の先後だけで決まるから", correct: false },
        { text: "Dは、Aから直接買ったので第三者ではないから", correct: false },
      ],
      explanation:
        "誤り。主張できません(不動産登記法5条2項)。",
    },
    {
      segments: [
        "Aが動産の乙をBに売り、引き渡さないうちにCにも売った場合、Bは、",
        "契約が先であることを理由に、引渡しがなくてもCに所有権を対抗することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "動産の譲渡は、引渡しがなければ対抗できないから", correct: true },
        { text: "動産は、登記をしなければ対抗できないから", correct: false },
        { text: "二重に売られた動産は、誰のものにもならないから", correct: false },
      ],
      explanation:
        "誤り。引渡しが必要です(178条)。",
    },
    {
      segments: [
        "Aが死亡し、子のBとCの遺産分割でBが甲土地の全部を取得した場合、Bは、法定相続分を超える部分についても、",
        "登記がなくても第三者に対抗することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相続分を超える部分は、対抗要件が必要だから", correct: true },
        { text: "遺産分割で取得した権利は、すべて登記が必要ないから", correct: false },
        { text: "超える部分は、そもそも取得できないから", correct: false },
      ],
      explanation:
        "誤り。登記が必要です(899条の2第1項)。",
    },
  ],
};
