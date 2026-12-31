import type { Question } from "@/types";

/** q586 債権譲渡の対抗要件と将来債権(民法466条の6・467条)。Issue #1196 */
export const saikenJouto5: Question = {
  id: "q586",
  topicId: "q60",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q586 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "債権譲渡の対抗要件と将来債権",
  law: "民法466条の6・467条",
  scenario:
    "AがBに対する債権をCに譲渡する場合に関して、次の記述を判定せよ。",
  lesson: [
    "対抗要件。債権の譲渡は、譲渡人が債務者に通知をするか、債務者が承諾をしなければ、債務者その他の第三者に対抗できない(467条1項)。",
    "第三者への対抗。債務者以外の第三者に対抗するには、確定日付のある証書が必要(467条2項)。将来の債権も譲渡でき、譲受人は発生した債権を当然に取得する(466条の6)。",
  ],
  choices: [
    {
      segments: [
        "Cが債務者Bに債権の譲渡を対抗するには、AがBに通知をするか、Bが承諾をしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "譲渡人の通知か債務者の承諾が必要だから", correct: true },
        { text: "Cの通知で足りるから", correct: false },
        { text: "何もしなくても対抗できるから", correct: false },
      ],
      explanation:
        "その通り(467条1項)。",
    },
    {
      segments: [
        "CがB以外の第三者に債権の譲渡を対抗するには、",
        "確定日付のない通知でも足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "確定日付のある証書が必要だから", correct: true },
        { text: "口頭の通知で足りるから", correct: false },
        { text: "第三者への対抗はできないから", correct: false },
      ],
      explanation:
        "誤り。債務者以外の第三者には、確定日付のある証書が必要です(467条2項)。",
    },
    {
      segments: [
        "AがBに通知をせず、Bも承諾していない場合でも、",
        "CがAの代理人としてではなく自分の名でBに通知をすれば、Bに譲渡を対抗することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "通知は譲渡人がするものだから", correct: true },
        { text: "譲受人の通知で常に足りるから", correct: false },
        { text: "通知はいらないから", correct: false },
      ],
      explanation:
        "誤り。通知は譲渡人Aがする必要があり、Cが自分の名で通知しても対抗できません(467条1項)。",
    },
    {
      segments: [
        "譲渡の意思表示の時にまだ発生していない債権は、",
        "譲渡することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "将来の債権も譲渡できるから", correct: true },
        { text: "発生するまで譲渡は無効だから", correct: false },
        { text: "債務者の承諾があれば可能だから", correct: false },
      ],
      explanation:
        "誤り。発生していない債権も譲渡でき、発生した債権を当然に取得します(466条の6)。",
    },
  ],
};
