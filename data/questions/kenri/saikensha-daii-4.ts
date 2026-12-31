import type { Question } from "@/types";

/** q624 債権者代位権(要件と行使の範囲)(民法423条・423条の2・423条の3)。Issue #1196 */
export const saikenshaDaii4: Question = {
  id: "q624",
  topicId: "q270",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q624 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "債権者代位権(要件と行使の範囲)",
  law: "民法423条・423条の2・423条の3",
  scenario:
    "Aが、Bに対する金銭債権を保全するため、BのCに対する権利を代位行使する場合に関して、次の記述を判定せよ。",
  lesson: [
    "要件。自己の債権を保全するため必要なときに行使できる。一身専属や差押禁止の権利は対象外(423条1項)。期限前は保存行為を除きできない(2項)。",
    "範囲。可分なら自己の債権の額の限度のみ(423条の2)。金銭や動産の引渡しは自己への支払や引渡しを求められ、履行されると被代位権利は消える(423条の3)。",
  ],
  choices: [
    {
      segments: [
        "Aの債権の期限が到来していなくても、Aは、保存行為であれば、BのCに対する権利を代位行使することができる。",
      ],
      correct: true,
      reasons: [
        { text: "保存行為は期限前でもできるから", correct: true },
        { text: "期限前は一切できないから", correct: false },
        { text: "裁判上の代位が必要だから", correct: false },
      ],
      explanation:
        "その通り(423条2項ただし書)。",
    },
    {
      segments: [
        "BのCに対する権利が、Bの一身に専属する権利であっても、Aは、",
        "債権を保全するため必要があれば、その権利を代位行使することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "一身専属の権利は代位できないから", correct: true },
        { text: "必要性があれば可能だから", correct: false },
        { text: "裁判所の許可があれば可能だから", correct: false },
      ],
      explanation:
        "誤り。一身専属の権利は代位行使できません(423条1項ただし書)。",
    },
    {
      segments: [
        "BのCに対する権利が100万円の金銭債権で、Aの債権が60万円のときは、Aは、60万円の限度でのみ、代位行使することができる。",
      ],
      correct: true,
      reasons: [
        { text: "可分な権利は自己の債権の限度だから", correct: true },
        { text: "全額行使できるから", correct: false },
        { text: "Cの同意が必要だから", correct: false },
      ],
      explanation:
        "その通り(423条の2)。",
    },
    {
      segments: [
        "CがAの求めに応じてAに直接支払ったときは、BのCに対する権利は、これによって消滅する。",
      ],
      correct: true,
      reasons: [
        { text: "相手方が債権者に支払えば消滅するから", correct: true },
        { text: "Bへの支払でなければ消えないから", correct: false },
        { text: "Bの承諾が必要だから", correct: false },
      ],
      explanation:
        "その通り(423条の3)。",
    },
  ],
};
