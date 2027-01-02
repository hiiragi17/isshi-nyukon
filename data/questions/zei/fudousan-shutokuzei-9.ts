import type { Question } from "@/types";

/** q865 不動産取得税(地方税法73条の15の2・附則11条の2・11条の5)。Issue #1516 */
export const fudousanShutokuzei9: Question = {
  id: "q865",
  topicId: "q27",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の２０問を作って」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q865 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000226_20260401_508AC0000000002",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "不動産取得税",
  law: "地方税法73条の15の2・附則11条の2・11条の5",
  scenario:
    "不動産取得税の税率・特例・免税点に関して判定せよ。",
  lesson: [
    "住宅と土地の税率は特例で3%、宅地の課税標準は価格の2分の1(いずれも令和9年3月31日まで)。免税点は土地16万円、建築の家屋66万円、その他の家屋34万円(附則11の2・11の5、73の15の2)。",
  ],
  choices: [
    {
      segments: [
        "令和8年4月1日に住宅を取得した場合の不動産取得税の標準税率は、100分の3である。",
      ],
      correct: true,
      reasons: [
        { text: "住宅と土地は期限まで3%だから", correct: true },
        { text: "住宅の標準税率は4%だから", correct: false },
        { text: "住宅の標準税率は2%だから", correct: false },
      ],
      explanation:
        "住宅と土地の取得は、特例で3%です。根拠: 附則11条の2第1項",
    },
    {
      segments: [
        "令和8年4月1日に宅地を取得した場合、その課税標準は、原則として価格の2分の1の額である。",
      ],
      correct: true,
      reasons: [
        { text: "宅地評価土地は期限まで2分の1だから", correct: true },
        { text: "宅地の課税標準は価格の全額だから", correct: false },
        { text: "宅地の課税標準は3分の1だから", correct: false },
      ],
      explanation:
        "宅地は、特例で価格の2分の1が課税標準です。根拠: 附則11条の5第1項",
    },
    {
      segments: [
        "土地の取得で課税標準となるべき額が16万円に満たない場合には、不動産取得税を課することができない。",
      ],
      correct: true,
      reasons: [
        { text: "土地の免税点は16万円だから", correct: true },
        { text: "土地の免税点は10万円だから", correct: false },
        { text: "土地に免税点はないから", correct: false },
      ],
      explanation:
        "土地は16万円未満なら課税されません。根拠: 73条の15の2第1項",
    },
    {
      segments: [
        "建築に係る家屋の取得では、課税標準となるべき額が一戸につき",
        "34万円に満たない場合に限り、課税することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "建築に係る家屋の免税点は66万円だから", correct: true },
        { text: "建築の家屋の免税点は23万円だから", correct: false },
        { text: "建築の家屋に免税点はないから", correct: false },
      ],
      explanation:
        "建築した家屋は1戸66万円未満なら課税されません。34万円はその他の家屋の基準です。根拠: 73条の15の2第1項",
    },
  ],
};
