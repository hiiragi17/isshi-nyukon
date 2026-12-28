import type { Question } from "@/types";

/** q338 不法行為(動物占有者の責任・正当防衛・胎児。民法718条・720条・721条)。Issue #848 */
export const fuhouKoui2: Question = {
  id: "q338",
  topicId: "q59",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q338 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "不法行為(動物占有者の責任・正当防衛・胎児)",
  law: "民法718条・720条・721条",
  scenario:
    "不法行為による損害賠償について考える。",
  lesson: [
    "動物の占有者。動物が他人に加えた損害を賠償する。ただし、動物の種類と性質に従い相当の注意で管理したときは別。占有者に代わって管理する者も同じ(718条)。",
    "正当防衛と胎児。他人の不法行為から権利を守るため、やむを得ず加害行為をした者は、賠償責任を負わない。被害者は、不法行為をした者に請求できる。他人の物から生じた急迫の危難を避けるため、その物を損傷した場合も準用する(720条)。胎児は、損害賠償の請求権については、生まれたものとみなす(721条)。",
  ],
  choices: [
    {
      segments: [
        "Aの飼い犬がBにけがをさせた場合、Aが犬の種類及び性質に従い相当の注意をもって管理していたときでも、",
        "Aは、損害賠償の責任を免れない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相当の注意をもって管理したときは、動物の占有者は責任を負わないから", correct: true },
        { text: "動物の占有者は、どのような場合も無過失で責任を負うから", correct: false },
        { text: "動物の加害については、誰も賠償責任を負わないから", correct: false },
      ],
      explanation:
        "誤り。相当の注意で管理していたことを示せば、責任を免れます(民法718条1項ただし書)。",
    },
    {
      segments: [
        "Aに代わって犬を管理するCも、相当の注意をもって管理していなければ、犬が他人に加えた損害を賠償する責任を負う。",
      ],
      correct: true,
      reasons: [
        { text: "占有者に代わって動物を管理する者も、同じ責任を負うから", correct: true },
        { text: "責任を負うのは、動物の所有者だけだから", correct: false },
        { text: "預かって世話をする者は、報酬を受けていなければ責任を負わないから", correct: false },
      ],
      explanation:
        "その通り。代わりに管理する人も同じ責任を負います(民法718条2項)。",
    },
    {
      segments: [
        "Dの不法行為から自己の権利を守るため、Eがやむを得ずFに損害を加えた場合、Eは賠償責任を負わないが、Fは、Dに対して損害賠償を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "正当防衛では加害者は責任を負わないが、被害者は不法行為をした者に請求できるから", correct: true },
        { text: "正当防衛が成立すると、被害者は誰にも賠償を請求できないから", correct: false },
        { text: "正当防衛でも、加害行為をした者が常に賠償責任を負うから", correct: false },
      ],
      explanation:
        "その通り。身を守ったEは責任を負わず、Fは原因を作ったDに請求します(民法720条1項)。",
    },
    {
      segments: [
        "不法行為の時に胎児であった者は、",
        "損害賠償の請求権を取得することはない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "胎児は、損害賠償の請求権については、既に生まれたものとみなされるから", correct: true },
        { text: "権利能力は出生に始まるので、例外は一切ないから", correct: false },
        { text: "胎児の損害賠償請求権は、母が取得するから", correct: false },
      ],
      explanation:
        "誤り。損害賠償の請求権については、胎児は生まれたものとみなされます(民法721条)。",
    },
  ],
};
