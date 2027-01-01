import type { Question } from "@/types";

/** q764 借地借家法(借地の裁判所の許可)(借地借家法17条・18条・20条)。Issue #1408 */
export const shakuchiKyoka5: Question = {
  id: "q764",
  topicId: "q215",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「問題の続きも進めて」(2027-01-01。別のセッションに書かれ、このセッションに伝えられた指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q764 参照",
  },
  lawVersion: {
    revisionId: "403AC0000000090_20230614_505AC0000000053",
    verifiedAgainst: "2023-06-14",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2023-06-14)が基準日と一致しないため checked とする。",
  },
  category: "権利関係(民法)",
  topic: "借地借家法(借地の裁判所の許可)",
  law: "借地借家法17条・18条・20条",
  scenario:
    "借地に関する裁判所の手続に関して判定せよ。",
  lesson: [
    "借地条件の変更と増改築の許可は17条、更新後の再築の許可は18条、競売で建物を取得した第三者への許可は20条。協議が調わないなどの場合に裁判所が判断する。",
  ],
  choices: [
    {
      segments: [
        "転借地権が設定されている場合、必要があるときは、裁判所は、転借地権者の申立てにより、転借地権とともに借地権についても借地条件の変更の裁判をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "転借地権者の申立てで借地権も裁判できるから", correct: true },
        { text: "転借地権者は申立てができないから", correct: false },
        { text: "借地権者の申立てに限られるから", correct: false },
      ],
      explanation:
        "必要があれば、転借地権者の申立てで両方を裁判できます。根拠: 17条5項",
    },
    {
      segments: [
        "裁判所は、増改築について借地権設定者の承諾に代わる許可をする場合、",
        "他の借地条件の変更や財産上の給付を命じることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "衡平のため必要があれば命じられるから", correct: true },
        { text: "許可と金銭は常に別の裁判だから", correct: false },
        { text: "当事者の合意がある場合だけだから", correct: false },
      ],
      explanation:
        "当事者間の衡平を図るため、条件の変更や給付を命じることができます。根拠: 17条3項",
    },
    {
      segments: [
        "契約の更新の後に残存期間を超える建物を築造するための承諾に代わる許可は、",
        "築造するやむを得ない事情がなくても、与えることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "やむを得ない事情があることが要件だから", correct: true },
        { text: "借地権者の希望があれば足りるから", correct: false },
        { text: "更新後は承諾がいらないから", correct: false },
      ],
      explanation:
        "やむを得ない事情があるのに承諾がない場合の制度です。根拠: 18条1項",
    },
    {
      segments: [
        "競売で借地上の建物を取得した第三者への、賃借権の譲渡の承諾に代わる許可は、",
        "借地権設定者に不利となるおそれがある場合でも与えることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "不利となるおそれがないことが要件だから", correct: true },
        { text: "競売の場合は要件がないから", correct: false },
        { text: "代金を払えば当然に認められるから", correct: false },
      ],
      explanation:
        "不利となるおそれがないのに承諾がない場合に、許可できます。根拠: 20条1項",
    },
  ],
};
