import type { Question } from "@/types";

/** q856 37条書面(宅建業法37条2項・3項)。Issue #1516 */
export const sanjunanaJou9: Question = {
  id: "q856",
  topicId: "q13",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の２０問を作って」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q856 参照",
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
  law: "宅建業法37条2項・3項",
  scenario:
    "宅地建物取引業者が建物の貸借の媒介をした場合の37条の書面に関して判定せよ。",
  lesson: [
    "貸借の37条書面には、借賃の額と支払時期・方法、引渡しの時期などを記載する。借賃以外の金銭は定めがあれば額・時期・目的を書き、宅建士が記名する(37条2項・3項)。",
  ],
  choices: [
    {
      segments: [
        "借賃の額並びにその支払の時期及び方法を記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "借賃の額・時期・方法は必ず記載するから", correct: true },
        { text: "借賃は重要事項説明に書けば足りるから", correct: false },
        { text: "支払方法は定めがあっても書かないから", correct: false },
      ],
      explanation:
        "借賃の額と、支払の時期と方法を書きます。根拠: 37条2項2号",
    },
    {
      segments: [
        "借賃以外の金銭の授受に関する定めがあるときは、その額並びに当該金銭の授受の時期及び目的を記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "借賃以外の金銭も定めがあれば記載するから", correct: true },
        { text: "敷金は書かなくてよいから", correct: false },
        { text: "目的は書かず額だけでよいから", correct: false },
      ],
      explanation:
        "敷金などの定めがあれば、額・時期・目的を書きます。根拠: 37条2項3号",
    },
    {
      segments: [
        "宅地建物取引士をして、その書面に記名させなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "37条書面には宅建士の記名が必要だから", correct: true },
        { text: "業者の代表者の記名で足りるから", correct: false },
        { text: "記名は35条書面だけに必要だから", correct: false },
      ],
      explanation:
        "37条の書面には、宅建士の記名が必要です。根拠: 37条3項",
    },
    {
      segments: [
        "この書面は、媒介により契約が成立した場合には、",
        "借主に交付すれば足り、貸主に交付する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "媒介では各当事者に交付するから", correct: true },
        { text: "貸主は自分で契約書を作るから", correct: false },
        { text: "交付は依頼者だけでよいから", correct: false },
      ],
      explanation:
        "媒介で成立したら、貸主と借主の両方に交付します。根拠: 37条2項",
    },
  ],
};
