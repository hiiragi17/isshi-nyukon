import type { Question } from "@/types";

/** q781 37条書面(宅建業法37条2項)。Issue #1408 */
export const sanjunanaJou6: Question = {
  id: "q781",
  topicId: "q13",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「業法と税を優先して作る」(2027-01-01)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q781 参照",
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
  law: "宅建業法37条2項",
  scenario:
    "宅地又は建物の貸借の媒介における37条書面に関して判定せよ。",
  lesson: [
    "貸借の37条書面は、当事者、物件の特定、引渡し時期、解除・損害賠償額の予定・天災の定め、借賃、借賃以外の金銭などを記載する。移転登記の申請時期、租税公課、契約不適合責任は記載事項でない(37条2項)。",
  ],
  choices: [
    {
      segments: [
        "建物の貸借の媒介では、借賃の額と、その支払の時期及び方法を37条書面に記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "借賃の額・時期・方法は必要な記載事項だから", correct: true },
        { text: "借賃は重要事項で説明すれば足りるから", correct: false },
        { text: "支払方法は定めがある場合だけ記載するから", correct: false },
      ],
      explanation:
        "借賃の額と支払の時期・方法は、必ず記載します。根拠: 37条2項2号",
    },
    {
      segments: [
        "建物の貸借の媒介では、",
        "移転登記の申請の時期を37条書面に記載しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "移転登記の時期は貸借の記載事項でないから", correct: true },
        { text: "貸借でも所有権が移るから", correct: false },
        { text: "定めがある場合に限り必要だから", correct: false },
      ],
      explanation:
        "移転登記の申請の時期は、売買と交換の記載事項です。根拠: 37条2項1号",
    },
    {
      segments: [
        "建物の貸借の媒介では、租税その他の公課の負担に関する定めがあるときであっても、",
        "宅地の貸借と異なり、その内容を37条書面に必ず記載しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "租税公課の定めは貸借の記載事項でないから", correct: true },
        { text: "建物の貸借では常に記載するから", correct: false },
        { text: "宅地の貸借でも必ず記載するから", correct: false },
      ],
      explanation:
        "租税公課の定めは、貸借の37条書面の記載事項ではありません。根拠: 37条2項1号",
    },
    {
      segments: [
        "貸借の媒介で、天災その他不可抗力による損害の負担に関する定めがあるときは、",
        "その内容を37条書面に記載する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "定めがあれば貸借でも記載するから", correct: true },
        { text: "天災の定めは売買だけの事項だから", correct: false },
        { text: "特約で省略できるから", correct: false },
      ],
      explanation:
        "天災の負担の定めがあれば、貸借でも記載します。根拠: 37条2項1号・1項10号",
    },
  ],
};
