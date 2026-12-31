import type { Question } from "@/types";

/** q561 夫婦の財産(管理者の変更と特有財産)(民法758条・759条・762条)。Issue #1196 */
export const fuufuZaisan4: Question = {
  id: "q561",
  topicId: "q330",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q561 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "夫婦の財産(管理者の変更と特有財産)",
  law: "民法758条・759条・762条",
  scenario:
    "夫婦であるAとBの財産関係に関して、次の記述を判定せよ。",
  lesson: [
    "管理者の変更。管理が不適当で財産を危うくしたときは、他方は自ら管理することを家庭裁判所に請求でき、共有財産は分割も請求できる(758条2項・3項)。変更や分割は登記しないと承継人・第三者に対抗できない(759条)。",
    "特有財産。婚姻前から持つ財産と、婚姻中に自己の名で得た財産は特有財産(762条1項)。",
  ],
  choices: [
    {
      segments: [
        "AがBの財産を管理している場合に、管理が失当で財産を危うくしたときは、Bは、自ら管理をすることを家庭裁判所に請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "自らの管理を家庭裁判所に請求できるから", correct: true },
        { text: "婚姻中は、管理者を変えることができないから", correct: false },
        { text: "請求できるのは、債権者だけだから", correct: false },
      ],
      explanation:
        "その通り(758条2項)。",
    },
    {
      segments: [
        "共有財産については、管理者の変更の請求とともに、その分割を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "共有財産は分割も請求できるから", correct: true },
        { text: "婚姻中は、共有財産を分割できないから", correct: false },
        { text: "分割は、離婚の時に限られるから", correct: false },
      ],
      explanation:
        "その通り(758条3項)。",
    },
    {
      segments: [
        "758条の規定により財産の管理者を変更したときは、その登記をしなければ、夫婦の承継人及び第三者に対抗することができない。",
      ],
      correct: true,
      reasons: [
        { text: "登記が対抗要件だから", correct: true },
        { text: "登記がなくても、誰にでも対抗できるから", correct: false },
        { text: "第三者に対抗するには、公正証書が必要だから", correct: false },
      ],
      explanation:
        "その通り(759条)。",
    },
    {
      segments: [
        "Aが婚姻前から所有していた不動産は、",
        "婚姻によって、AとBの共有財産となる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "婚姻前からの財産は、特有財産だから", correct: true },
        { text: "婚姻中は、Bが単独で所有するから", correct: false },
        { text: "登記をしなければ、共有になるから", correct: false },
      ],
      explanation:
        "誤り。婚姻前から有する財産は、Aの特有財産です(762条1項)。",
    },
  ],
};
