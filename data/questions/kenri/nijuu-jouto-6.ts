import type { Question } from "@/types";

/** q703 二重譲渡(民法96条3項・545条1項・不動産登記法5条2項)。Issue #1302 */
export const nijuuJouto6: Question = {
  id: "q703",
  topicId: "q1",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q703 参照",
  },
  lawVersion: {
    revisionId: "416AC0000000123_20260401_506AC0000000030",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は不動産登記法の版。民法の版は 129AC0000000089_20260401_506AC0000000033。",
  },
  category: "権利関係(民法)",
  topic: "二重譲渡",
  law: "民法96条3項・545条1項・不動産登記法5条2項",
  scenario:
    "物権の対抗と第三者に関して判定せよ。",
  lesson: [
    "登記を申請する義務を負う第三者は、登記がないことを主張できない。ただし、その登記の原因が自分の登記の原因より後に生じたときは別(不登法5条2項)。",
    "詐欺による取消しは、善意無過失の第三者に対抗できない(96条3項)。解除は、解除前に権利を取得して登記を備えた第三者の権利を害せない(545条1項)。",
  ],
  choices: [
    {
      segments: [
        "他人のために登記を申請する義務を負う者であっても、その登記の原因が自己の登記の原因より後に生じたときは、その他人に登記がないことを主張することができる。",
      ],
      correct: true,
      reasons: [
        { text: "不動産登記法がただし書で認めているから", correct: true },
        { text: "登記申請義務者は例外なく主張できないから", correct: false },
        { text: "登記の原因の先後は関係がないから", correct: false },
      ],
      explanation:
        "後の原因でできた登記なら、主張できる場合があります。根拠: 不動産登記法5条2項ただし書",
    },
    {
      segments: [
        "詐欺による意思表示の取消しは、善意の第三者には、",
        "過失があっても対抗することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "対抗できないのは善意かつ過失がない第三者だから", correct: true },
        { text: "第三者が善意なら過失は問わないから", correct: false },
        { text: "取消しは誰にも対抗できるから", correct: false },
      ],
      explanation:
        "保護されるのは、善意で過失のない第三者です。根拠: 96条3項",
    },
    {
      segments: [
        "契約が解除されたときは、解除前に権利を取得して登記を備えた第三者の権利も、",
        "当然に消滅する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "解除は第三者の権利を害することができないから", correct: true },
        { text: "解除には遡及効がないので影響しないから", correct: false },
        { text: "第三者の権利は登記があっても消えるから", correct: false },
      ],
      explanation:
        "解除しても、解除前に権利を取得して登記を備えた第三者の権利は害されません。根拠: 545条1項ただし書",
    },
    {
      segments: [
        "詐欺又は強迫によって登記の申請を妨げた第三者は、",
        "その登記がないことを主張することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "そのような第三者は登記の欠缺を主張できないから", correct: true },
        { text: "強迫した者も自由に主張できるから", correct: false },
        { text: "妨げた行為が軽ければ主張できるから", correct: false },
      ],
      explanation:
        "詐欺や強迫で登記を妨げた者は、主張できません。根拠: 不動産登記法5条1項",
    },
  ],
};
