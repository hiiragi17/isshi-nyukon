import type { Question } from "@/types";

/** q321 保証人に及ぶ効力と抗弁(○3つ) */
export const hoshou2: Question = {
  id: "q321",
  topicId: "q42",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #941)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにして」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q321",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "保証・連帯保証",
  law: "民法448条・452条・457条",
  scenario: "Aを債権者、Bを主たる債務者とし、Cが保証人(連帯保証人ではない)となった。次の記述を判定せよ。",
  lesson: [
    "主たる債務者への履行の請求などによる時効の完成猶予・更新は、保証人にも及ぶ。",
    "主たる債務者に相殺権などがあるときは、その限度で保証人は履行を拒める。",
    "後から主たる債務が重くなっても、保証人の負担は重くならない。",
    "主たる債務者の破産手続開始決定や行方不明のときは、催告の抗弁はできない。",
  ],
  choices: [
    {
      segments: [
        "AのBに対する履行の請求によって生じた時効の完成猶予及び更新は、",
        "Cに対しても、その効力を生ずる。",
      ],
      correct: true,
      reasons: [
        {
          text: "主たる債務者への請求による完成猶予・更新は、保証人にも及ぶから",
          correct: true,
        },
        {
          text: "保証人の債務の時効は、主たる債務者への請求の影響を受けないから",
          correct: false,
        },
        {
          text: "保証人に効力が及ぶのは、保証人の同意があるときだけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り(457条1項)。",
    },
    {
      segments: [
        "BがAに対して相殺権を有するときは、相殺権の行使によってBが債務を免れるべき限度において、",
        "Cは、Aに対して債務の履行を拒むことができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "主たる債務者の相殺権の限度で、保証人は履行を拒めるから",
          correct: true,
        },
        {
          text: "主たる債務者の相殺権は、保証人には一切関係がないから",
          correct: false,
        },
        {
          text: "保証人は、主たる債務者に相殺権があれば全額を常に拒めるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(457条3項)。",
    },
    {
      segments: [
        "保証契約の締結後にBの債務の目的又は態様が加重されたときであっても、",
        "Cの負担は加重されない。",
      ],
      correct: true,
      reasons: [
        {
          text: "締結後に主たる債務が重くなっても、保証人の負担は増えないから",
          correct: true,
        },
        {
          text: "保証人の負担は、主たる債務の変更に常に連動するから",
          correct: false,
        },
        {
          text: "加重されたときは、保証契約が当然に消滅するから",
          correct: false,
        },
      ],
      explanation:
        "その通り(448条2項)。",
    },
    {
      segments: [
        "Bが破産手続開始の決定を受けた場合であっても、AがCに履行を請求したときは、",
        "Cは、まずBに催告をすべき旨を請求することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "主たる債務者が破産手続開始の決定を受けたときは、催告の請求ができないから",
          correct: true,
        },
        {
          text: "保証人は、どんな場合も催告の請求ができるから",
          correct: false,
        },
        {
          text: "催告の請求ができないのは、連帯保証人の場合だけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。破産手続開始の決定があれば請求できません(452条ただし書)。",
    },
  ],
};
