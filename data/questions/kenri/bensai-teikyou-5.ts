import type { Question } from "@/types";

/** q666 弁済の提供と受領遅滞(民法492条・493条・413条・413条の2)。Issue #1302 */
export const bensaiTeikyou5: Question = {
  id: "q666",
  topicId: "q277",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q666 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "弁済の提供と受領遅滞",
  law: "民法492条・493条・413条・413条の2",
  scenario:
    "売主Aは、買主Bに特定の絵画を引き渡す債務を負う。弁済の提供と受領遅滞に関して判定せよ。",
  lesson: [
    "提供の効果。提供の時から債務不履行の責任を免れる。受領を拒んでいれば準備の通知と催告で足りる(492条・493条)。",
    "受領遅滞。特定物の保存義務は提供の時から自己の財産と同一の注意に下がり、増加費用は債権者負担。提供後の双方に責任のない不能は債権者の責任とみなす(413条・413条の2)。",
  ],
  choices: [
    {
      segments: [
        "Aは、弁済の提供をした時から、債務を履行しないことによる責任を免れる。",
      ],
      correct: true,
      reasons: [
        { text: "提供すれば不履行の責任を負わないから", correct: true },
        { text: "引渡しが完了するまで責任を負うから", correct: false },
        { text: "裁判所の認定が必要だから", correct: false },
      ],
      explanation:
        "提供すれば、その後の不履行の責任は負いません。根拠: 492条",
    },
    {
      segments: [
        "Bが受領を拒み、提供があった後に、AとBのどちらの責任でもない事由で引渡しができなくなったときは、その不能はBの責任によるものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "受領遅滞中の不能は債権者の責任とみなすから", correct: true },
        { text: "提供後も危険はAに残るから", correct: false },
        { text: "不能は双方の責任とされるから", correct: false },
      ],
      explanation:
        "受領拒否の後に双方の責任でなく不能になれば、債権者の責任とみなします。根拠: 413条の2第2項",
    },
    {
      segments: [
        "Bが受領を拒んだことで絵画の引渡し費用が増えた場合、その増加額はBの負担となる。",
      ],
      correct: true,
      reasons: [
        { text: "受領遅滞による増加費用は債権者が負担するから", correct: true },
        { text: "費用は常にAが負担するから", correct: false },
        { text: "双方で折半するから", correct: false },
      ],
      explanation:
        "受領拒否で増えた費用は、債権者が負担します。根拠: 413条2項",
    },
    {
      segments: [
        "Aが弁済の提供をしたのにBが受領を拒んだ後、Aが絵画を引き渡すまでの保存について、",
        "Aは、引渡しまで、善良な管理者の注意をもって保存しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "自己の財産に対するのと同一の注意で足りるから", correct: true },
        { text: "保存義務は完全になくなるから", correct: false },
        { text: "受領拒否後は第三者に預ける義務があるから", correct: false },
      ],
      explanation:
        "提供して受領を拒まれた後は、自分の物と同じ程度の注意で足ります。根拠: 413条1項",
    },
  ],
};
