import type { Question } from "@/types";

/** q432 取消しと追認(民法120条・122条・124条・125条)。Issue #848 */
export const torikeshiTsuinin3: Question = {
  id: "q432",
  topicId: "q327",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「true にしてレビューを通ったらマージまで進めてよい」(別セッションから中継)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q432 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "取消しと追認",
  law: "民法120条・122条・124条・125条",
  scenario:
    "取り消すことができる行為に関する次の記述を判定せよ。",
  lesson: [
    "取消権者と追認。制限行為能力の場合は、本人、代理人、承継人、同意できる者が取り消せる。追認すると、以後は取り消せない(120条1項・122条)。",
    "追認の時期と法定追認。原則は、原因の状況が消え、取消権を知った後。法定代理人の追認は、状況の消滅を待たなくてよい。追認できる時以後の履行の請求などは、異議をとどめなければ追認とみなす(124条・125条)。",
  ],
  choices: [
    {
      segments: [
        "取り消すことができる行為は、取消権を有する者が追認したときは、以後、取り消すことができない。",
      ],
      correct: true,
      reasons: [
        { text: "追認すると、取り消せなくなるから", correct: true },
        { text: "追認した後でも、期間内なら取り消せるから", correct: false },
        { text: "追認には、相手方の承諾が必要だから", correct: false },
      ],
      explanation:
        "その通り(122条)。",
    },
    {
      segments: [
        "未成年者がした取り消すことができる行為を法定代理人が追認する場合でも、",
        "未成年であるという状況が消滅した後でなければ、追認の効力は生じない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "法定代理人の追認は、状況の消滅を待たなくてよいから", correct: true },
        { text: "法定代理人は、そもそも追認ができないから", correct: false },
        { text: "追認には、家庭裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "誤り。消滅前でも追認できます(124条2項1号)。",
    },
    {
      segments: [
        "追認をすることができる時以後に、取消権者が、取り消すことができる行為について相手方に履行を請求した場合には、",
        "異議をとどめたときでも、追認をしたものとみなされる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "異議をとどめたときは、追認とみなされないから", correct: true },
        { text: "履行の請求は、追認とみなす事由ではないから", correct: false },
        { text: "追認は、書面でしなければ効力がないから", correct: false },
      ],
      explanation:
        "誤り。異議をとどめれば別です(125条ただし書)。",
    },
    {
      segments: [
        "行為能力の制限によって取り消すことができる行為は、",
        "その行為に同意をすることができる者は、取り消すことができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "同意をすることができる者も、取り消せるから", correct: true },
        { text: "取り消せるのは、制限行為能力者本人だけだから", correct: false },
        { text: "取り消せるのは、行為の相手方だけだから", correct: false },
      ],
      explanation:
        "誤り。取り消せます(120条1項)。",
    },
  ],
};
