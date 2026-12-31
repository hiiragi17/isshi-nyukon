import type { Question } from "@/types";

/** q565 危険の移転と解除(民法536条・542条・543条・567条)。Issue #1196 */
export const kikenFutan4: Question = {
  id: "q565",
  topicId: "q61",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q565 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "危険の移転と解除",
  law: "民法536条・542条・543条・567条",
  scenario:
    "AがBに特定の建物甲を売った場合に関して、次の記述を判定せよ。",
  lesson: [
    "引渡し後の滅失。引渡し以後に双方の責めに帰することができない事由で滅失・損傷したとき、買主は追完・減額・賠償・解除を請求できず、代金の支払を拒めない(567条1項)。",
    "引渡し前の滅失。双方の責めに帰することができない事由なら、買主は代金の支払を拒め(536条1項)、履行の全部が不能なら催告なしで解除できる(542条1項1号)。債権者の責めに帰すべき事由なら解除できない(543条)。売主が契約に適合する提供をしたのに、買主が受取りを拒み、又は受け取れない場合、提供の時以後に双方の責めによらず滅失・損傷したときも、買主は解除できない(567条2項)。",
  ],
  choices: [
    {
      segments: [
        "甲がBに引き渡された後に、A・B双方の責めに帰することができない事由で甲が滅失した場合、",
        "Bは、滅失を理由に契約を解除することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "引渡し後は、滅失を理由に解除できないから", correct: true },
        { text: "引渡し後は、当然に契約が無効になるから", correct: false },
        { text: "解除できるのは、Aだけだから", correct: false },
      ],
      explanation:
        "誤り。引渡し後は解除できません(567条1項)。",
    },
    {
      segments: [
        "Aが引渡しの提供をする前に、A・B双方の責めに帰することができない事由で甲が滅失し、引渡しが全部不能になった場合、Bは、催告をすることなく、契約を解除することができる。",
      ],
      correct: true,
      reasons: [
        { text: "全部の履行が不能なら、催告なしで解除できるから", correct: true },
        { text: "解除には、常に催告が必要だから", correct: false },
        { text: "双方に帰責事由がなければ、解除できないから", correct: false },
      ],
      explanation:
        "その通り(542条1項1号)。",
    },
    {
      segments: [
        "引渡し前に、買主Bの責めに帰すべき事由で甲が滅失し、引渡しができなくなった場合、",
        "Bは、履行不能を理由に契約を解除することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "債権者に帰責事由があるときは、解除できないから", correct: true },
        { text: "履行不能では、解除ができないから", correct: false },
        { text: "解除には、Aの同意が必要だから", correct: false },
      ],
      explanation:
        "誤り。債権者の責めに帰すべき事由による不履行では解除できません(543条)。",
    },
    {
      segments: [
        "引渡し前に、A・B双方の責めに帰することができない事由で甲が滅失した場合、",
        "Bの代金を支払う債務は、何もしなくても当然に消滅する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "当然に消滅せず、支払を拒むことができるだけだから", correct: true },
        { text: "代金の支払を拒むこともできないから", correct: false },
        { text: "代金は、半分だけ支払うから", correct: false },
      ],
      explanation:
        "誤り。536条1項は、反対給付の履行を拒むことができるという定めです。消滅させるには解除します。",
    },
  ],
};
