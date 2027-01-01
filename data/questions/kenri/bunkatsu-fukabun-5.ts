import type { Question } from "@/types";

/** q740 分割債権と不可分債権・連帯債権(民法427条〜430条・432条・436条)。Issue #1408 */
export const bunkatsuFukabun5: Question = {
  id: "q740",
  topicId: "q339",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「続けてください」(2027-01-01。q730 以降の20問を続けるかの問いへの返事)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q740 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "分割債権と不可分債権・連帯債権",
  law: "民法427条〜430条・432条・436条",
  scenario:
    "債権者や債務者が複数いる場合に関して判定せよ。",
  lesson: [
    "別段の意思表示がなければ、等しい割合で分かれる(427条)。性質上の不可分債務には、連帯債務の規定を準用する(430条、440条を除く)。",
  ],
  choices: [
    {
      segments: [
        "A・B・CがDから30万円の物を買った場合、別段の意思表示がなければ、各自が10万円の代金債務を負う。",
      ],
      correct: true,
      reasons: [
        { text: "金銭債務は等しい割合で分かれるから", correct: true },
        { text: "各自が30万円の債務を負うから", correct: false },
        { text: "代表者だけが債務を負うから", correct: false },
      ],
      explanation:
        "可分の債務は、等しい割合で分かれます。根拠: 427条",
    },
    {
      segments: [
        "A・B・Cが性質上不可分の債務をDに負う場合、",
        "Dは、3人の全員に同時に請求しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "1人にも全員にも請求できるから", correct: true },
        { text: "代表者を決めて請求するから", correct: false },
        { text: "分割して請求するしかないから", correct: false },
      ],
      explanation:
        "不可分債務は連帯債務の規定を準用し、1人に全部を請求できます。根拠: 430条・436条",
    },
    {
      segments: [
        "不可分債権者の1人AとDとの間に混同があったときは、",
        "Dは、他の不可分債権者との関係でも、弁済をしたものとみなされる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "不可分債権には混同の規定が準用されないから", correct: true },
        { text: "混同はいつでも絶対的効力を生ずるから", correct: false },
        { text: "Aの持分の割合だけ弁済とみなすから", correct: false },
      ],
      explanation:
        "不可分債権には、435条(混同)は準用されません。根拠: 428条",
    },
    {
      segments: [
        "連帯債権では、",
        "債務者は、全ての債権者のためであっても、債権者の1人に対して履行することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "各債権者に履行できるから", correct: true },
        { text: "全員がそろわないと弁済できないから", correct: false },
        { text: "代表者にだけ弁済できるから", correct: false },
      ],
      explanation:
        "債務者は、全ての債権者のために、各債権者へ履行できます。根拠: 432条",
    },
  ],
};
