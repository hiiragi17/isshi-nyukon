import type { Question } from "@/types";

/** q663 債権者代位権(民法423条・423条の5・423条の7)。Issue #1302 */
export const saikenshaDaii5: Question = {
  id: "q663",
  topicId: "q270",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q663 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "債権者代位権",
  law: "民法423条・423条の5・423条の7",
  scenario:
    "Aは、Bに金銭債権を持ち、Bは、Cに金銭債権を持っている。債権者代位権に関して判定せよ。",
  lesson: [
    "要件。債権を保全する必要があれば債務者の権利を行使できる。期限前は保存行為を除き行使できない(423条1項・2項)。",
    "効果。代位しても債務者は処分でき、相手方は抗弁を主張できる。登記請求権の代位もある(423条の4・423条の5・423条の7)。",
  ],
  choices: [
    {
      segments: [
        "Aが代位権を行使した場合、Cは、Bに対して主張することができる抗弁をもって、Aに対抗することができる。",
      ],
      correct: true,
      reasons: [
        { text: "相手方は債務者への抗弁を債権者にも主張できるから", correct: true },
        { text: "代位されると抗弁は失われるから", correct: false },
        { text: "抗弁の主張には裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "相手方は、債務者に言える抗弁を代位債権者にも言えます。根拠: 423条の4",
    },
    {
      segments: [
        "Aが代位権を行使した場合でも、",
        "Bは、Cに対する権利について、自ら取り立てることができなくなる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "債務者の処分は妨げられないから", correct: true },
        { text: "代位があると債務者は権利を失うから", correct: false },
        { text: "代位中は裁判所が権利を管理するから", correct: false },
      ],
      explanation:
        "代位されても、債務者は自分で取り立てられます。根拠: 423条の5",
    },
    {
      segments: [
        "Aが代位権の行使に係る訴えを提起したときは、",
        "Bに対する訴訟告知は不要である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "遅滞なく訴訟告知をしなければならないから", correct: true },
        { text: "訴訟告知はCに対してする必要があるから", correct: false },
        { text: "訴訟告知は任意だから", correct: false },
      ],
      explanation:
        "代位訴訟を起こしたら、債務者へ告知します。根拠: 423条の6",
    },
    {
      segments: [
        "Aの債権が強制執行により実現することのできないものであるときでも、",
        "Aは、債権を保全する必要があれば、Bの権利を代位して行使することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "強制執行できない債権では代位できないから", correct: true },
        { text: "必要性があれば何でも代位できるから", correct: false },
        { text: "保存行為なら期限の制限と同じく代位できるから", correct: false },
      ],
      explanation:
        "強制執行できない債権では、代位権を使えません。根拠: 423条3項",
    },
  ],
};
