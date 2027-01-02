import type { Question } from "@/types";

/** q849 景品表示法(景品表示法8条・12条)。Issue #1516 */
export const keihinSochi5: Question = {
  id: "q849",
  topicId: "q57",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q849 参照",
  },
  lawVersion: {
    revisionId: "337AC0000000134_20250601_504AC0000000068",
    verifiedAgainst: "2025-06-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日が基準日と一致しない法令があるため checked とする。",
  },
  category: "税・その他",
  topic: "景品表示法",
  law: "景品表示法8条・12条",
  scenario:
    "景品表示法の課徴金納付命令に関して判定せよ。",
  lesson: [
    "課徴金は対象の売上額の3%。相当の注意を怠っていないと認められるときや、150万円未満のときは命じられない。やめた日から5年を過ぎると命じられない。1万円未満は切り捨て(8条・12条)。",
  ],
  choices: [
    {
      segments: [
        "課徴金の額が150万円未満であるときは、内閣総理大臣は、課徴金の納付を命ずることができない。",
      ],
      correct: true,
      reasons: [
        { text: "150万円未満は納付を命じられないから", correct: true },
        { text: "金額にかかわらず命じなければならないから", correct: false },
        { text: "下限は50万円だから", correct: false },
      ],
      explanation:
        "計算した額が150万円未満なら、命じることができません。根拠: 8条1項ただし書",
    },
    {
      segments: [
        "事業者が、表示が不当表示に当たることを知らず、かつ、知らないことにつき相当の注意を怠った者でないと認められるときは、課徴金の納付を命ずることができない。",
      ],
      correct: true,
      reasons: [
        { text: "相当の注意を尽くしていれば命じられないから", correct: true },
        { text: "知らなかったと言えば足りるから", correct: false },
        { text: "過失がなくても命じなければならないから", correct: false },
      ],
      explanation:
        "知らず、注意も怠っていないと認められれば、命じられません。根拠: 8条1項ただし書",
    },
    {
      segments: [
        "課徴金対象行為をやめた日から5年を経過したときは、内閣総理大臣は、その行為に係る課徴金の納付を命ずることができない。",
      ],
      correct: true,
      reasons: [
        { text: "やめた日から5年で命じられなくなるから", correct: true },
        { text: "期間の制限はないから", correct: false },
        { text: "期間は10年だから", correct: false },
      ],
      explanation:
        "やめた日から5年を過ぎると、納付を命じられません。根拠: 12条7項",
    },
    {
      segments: [
        "計算した課徴金の額に1万円未満の端数があるときは、",
        "その端数は切り上げる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "1万円未満の端数は切り捨てるから", correct: true },
        { text: "端数は四捨五入するから", correct: false },
        { text: "1円単位まで納付するから", correct: false },
      ],
      explanation:
        "1万円未満の端数は切り捨てます。根拠: 12条2項",
    },
  ],
};
