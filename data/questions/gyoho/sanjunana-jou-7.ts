import type { Question } from "@/types";

/** q783 37条書面(宅建業法37条1項)。Issue #1408 */
export const sanjunanaJou7: Question = {
  id: "q783",
  topicId: "q13",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「業法と税を優先して作る」(2027-01-01)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q783 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "37条書面",
  law: "宅建業法37条1項",
  scenario:
    "宅地又は建物の売買の37条書面に関して判定せよ。",
  lesson: [
    "当事者、物件の特定、代金と支払時期・方法、引渡し時期、移転登記の申請時期は、定めの有無にかかわらず記載する。解除、損害賠償額の予定、天災、契約不適合責任、租税公課などは定めがあるときに記載する(37条1項)。",
  ],
  choices: [
    {
      segments: [
        "宅建業者は、建物の売買の媒介をしたときは、移転登記の申請の時期を37条書面に記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "移転登記の申請の時期は必ず記載する事項だから", correct: true },
        { text: "定めがある場合だけ記載するから", correct: false },
        { text: "司法書士が決めるので記載しないから", correct: false },
      ],
      explanation:
        "移転登記の申請の時期は、必ず記載します。根拠: 37条1項5号",
    },
    {
      segments: [
        "既存の建物の売買の媒介をした場合、",
        "建物の構造耐力上主要な部分等の状況について当事者の双方が確認した事項は、記載しなくてよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "双方が確認した事項は記載事項だから", correct: true },
        { text: "重要事項で説明すれば足りるから", correct: false },
        { text: "新築の建物だけの事項だから", correct: false },
      ],
      explanation:
        "既存の建物では、当事者双方が確認した事項を記載します。根拠: 37条1項2号の2",
    },
    {
      segments: [
        "損害賠償額の予定又は違約金に関する定めがない場合でも、",
        "宅建業者は、定めがない旨を37条書面に必ず記載しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "定めがあるときに内容を記載する事項だから", correct: true },
        { text: "違約金は必ず定めなければならないから", correct: false },
        { text: "定めがなければ契約できないから", correct: false },
      ],
      explanation:
        "この事項は、定めがあるときに内容を記載します。根拠: 37条1項8号",
    },
    {
      segments: [
        "代金についての金銭の貸借のあっせんに関する定めがある場合、",
        "あっせんに係る金銭の貸借が成立しないときの措置は、記載しなくてよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "不成立のときの措置は記載事項だから", correct: true },
        { text: "重要事項で説明すれば足りるから", correct: false },
        { text: "銀行が決める事項だから", correct: false },
      ],
      explanation:
        "あっせんの定めがあれば、不成立のときの措置を記載します。根拠: 37条1項9号",
    },
  ],
};
