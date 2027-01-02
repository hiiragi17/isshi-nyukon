import type { Question } from "@/types";

/** q809 印紙税(印紙税法8条・11条)。Issue #1408 */
export const inshizei7: Question = {
  id: "q809",
  topicId: "q29",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q809 参照",
  },
  lawVersion: {
    revisionId: "342AC0000000023_20260401_507AC0000000052",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "印紙税",
  law: "印紙税法8条・11条",
  scenario:
    "印紙税の納付方法に関して判定せよ。",
  lesson: [
    "原則は、課税文書の作成の時までに印紙をはって納付し、消印する(8条)。毎月継続して作成する文書や、特定の日に多量に作成する文書で、様式が同じで作成の事実が後で明らかなものは、所轄税務署長の承認を受ければ、金銭でまとめて納付できる(11条)。",
  ],
  choices: [
    {
      segments: [
        "課税文書の作成者は、原則として、作成の時までに、印紙を文書にはり付ける方法で印紙税を納付しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "作成の時までの貼付が原則だから", correct: true },
        { text: "作成の翌月末までに納付すればよいから", correct: false },
        { text: "交付を受けた相手が納付するから", correct: false },
      ],
      explanation:
        "印紙は、文書を作る時までにはります。根拠: 8条1項",
    },
    {
      segments: [
        "印紙をはり付けた場合には、文書と印紙の彩紋とにかけて、判明に印紙を消さなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "貼付した印紙には消印が必要だから", correct: true },
        { text: "消印は税務署が行うから", correct: false },
        { text: "消印は任意だから", correct: false },
      ],
      explanation:
        "はった印紙は、文書にかけて消印します。根拠: 8条2項",
    },
    {
      segments: [
        "毎月継続して作成される、様式が同一の課税文書などは、所轄税務署長の承認を受けて、印紙にかえて金銭で納付できる。",
      ],
      correct: true,
      reasons: [
        { text: "承認を受けた一定の文書は金銭納付できるから", correct: true },
        { text: "金銭納付はいつでも自由に選べるから", correct: false },
        { text: "金銭納付は国や地方公共団体に限るから", correct: false },
      ],
      explanation:
        "一定の文書は、税務署長の承認で金銭納付できます。根拠: 11条1項",
    },
    {
      segments: [
        "金銭納付の承認を受けた者は、",
        "承認を受けた課税文書に、何の表示もする必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "財務省令で定める書式の表示が必要だから", correct: true },
        { text: "代わりに印紙をはる必要があるから", correct: false },
        { text: "表示は税務署が後で行うから", correct: false },
      ],
      explanation:
        "承認を受けた文書には、決まった表示をします。根拠: 11条3項",
    },
  ],
};
