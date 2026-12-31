import type { Question } from "@/types";

/** q705 相続と登記(共同相続・遺産分割・相続放棄)(民法915条・919条・921条・938条)。Issue #1302 */
export const souzokuTouki6: Question = {
  id: "q705",
  topicId: "q22",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q705 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "相続と登記(共同相続・遺産分割・相続放棄)",
  law: "民法915条・919条・921条・938条",
  scenario:
    "相続の放棄と承認に関して判定せよ。",
  lesson: [
    "放棄などは、相続を知った時から3か月以内(915条1項)。一度した承認や放棄は撤回できない(919条1項)。",
    "相続財産の全部か一部を処分すると、単純承認とみなされる(921条1号)。",
  ],
  choices: [
    {
      segments: [
        "相続の放棄をしようとする者は、その旨を家庭裁判所に申述しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "放棄は家庭裁判所への申述で行うから", correct: true },
        { text: "他の相続人に通知すればよいから", correct: false },
        { text: "口頭の意思表示だけで足りるから", correct: false },
      ],
      explanation:
        "相続放棄は、家庭裁判所に申述します。根拠: 938条",
    },
    {
      segments: [
        "相続人は、熟慮期間内であれば、した相続の放棄を、",
        "自由に撤回することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "承認も放棄も期間内でも撤回できないから", correct: true },
        { text: "期間内なら撤回できるから", correct: false },
        { text: "他の相続人の同意があれば撤回できるから", correct: false },
      ],
      explanation:
        "いったんした放棄は、撤回できません。根拠: 919条1項",
    },
    {
      segments: [
        "相続人が相続財産の一部を処分しても、",
        "放棄や承認の手続をしていないので、単純承認とはみなされない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "処分は単純承認とみなされる事由だから", correct: true },
        { text: "処分は手続ではないので影響しないから", correct: false },
        { text: "一部の処分は限定承認になるから", correct: false },
      ],
      explanation:
        "財産を処分すると、単純承認とみなされます。根拠: 921条1号",
    },
    {
      segments: [
        "相続の放棄や承認の期間は、",
        "相続の開始の時から1年である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "自己のために相続があったことを知った時から3か月だから", correct: true },
        { text: "知った時から6か月だから", correct: false },
        { text: "相続開始から10か月だから", correct: false },
      ],
      explanation:
        "期間は、相続を知った時から3か月です。根拠: 915条1項",
    },
  ],
};
