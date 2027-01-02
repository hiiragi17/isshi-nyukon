import type { Question } from "@/types";

/** q789 地価公示(地価公示法2条・6条・7条)。Issue #1408 */
export const chikaKoji6: Question = {
  id: "q789",
  topicId: "q30",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「業法と税を優先して作る」(2027-01-01)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q789 参照",
  },
  lawVersion: {
    revisionId: "344AC0000000049_20250601_504AC0000000068",
    verifiedAgainst: "2025-06-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日が基準日と一致しない法令があるため checked とする。",
  },
  category: "税・その他",
  topic: "地価公示",
  law: "地価公示法2条・6条・7条",
  scenario:
    "地価公示の手続に関して判定せよ。",
  lesson: [
    "土地鑑定委員会が、2人以上の不動産鑑定士の鑑定評価を求めて正常な価格を判定し、官報で公示する。関係市町村長に図書を送り、市町村長は一般の閲覧に供する。",
  ],
  choices: [
    {
      segments: [
        "土地鑑定委員会は、標準地の正常な価格を判定したときは、標準地の地積及び形状も官報で公示しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "地積と形状は公示事項だから", correct: true },
        { text: "価格だけを公示すればよいから", correct: false },
        { text: "地積は登記簿で分かるので公示しないから", correct: false },
      ],
      explanation:
        "地積と形状も公示します。根拠: 6条3号",
    },
    {
      segments: [
        "関係市町村の長は、土地鑑定委員会から送付された図書を、",
        "閲覧の請求があった利害関係人に限って閲覧させれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "一般の閲覧に供する必要があるから", correct: true },
        { text: "閲覧させてはならないから", correct: false },
        { text: "有料で交付するものだから", correct: false },
      ],
      explanation:
        "市町村の事務所で、一般の閲覧に供します。根拠: 7条2項",
    },
    {
      segments: [
        "公示区域内の標準地の正常な価格の判定にあたり、土地鑑定委員会は、",
        "1人の不動産鑑定士の鑑定評価を求めれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "2人以上の鑑定評価が必要だから", correct: true },
        { text: "鑑定評価は不要だから", correct: false },
        { text: "3人以上の鑑定評価が必要だから", correct: false },
      ],
      explanation:
        "2人以上の不動産鑑定士の鑑定評価を求めます。根拠: 2条1項",
    },
    {
      segments: [
        "標準地に建物がある場合の正常な価格は、",
        "その建物が存するものとして通常成立すると認められる価格である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "建物などがないものとして判定するから", correct: true },
        { text: "建物の価格を加えた額だから", correct: false },
        { text: "固定資産税評価額のことだから", correct: false },
      ],
      explanation:
        "建物や地上権などがないものとして判定します。根拠: 2条2項",
    },
  ],
};
