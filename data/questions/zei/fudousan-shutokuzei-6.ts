import type { Question } from "@/types";

/** q784 不動産取得税(地方税法73条の7・73条の13・73条の15の2)。Issue #1408 */
export const fudousanShutokuzei6: Question = {
  id: "q784",
  topicId: "q27",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「業法と税を優先して作る」(2027-01-01)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q784 参照",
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
  law: "地方税法73条の7・73条の13・73条の15の2",
  scenario:
    "不動産取得税に関して判定せよ。",
  lesson: [
    "課税標準は取得した時の不動産の価格。相続や法人の合併による取得は非課税。免税点は土地16万円、建築の家屋は1戸66万円、その他の家屋は1戸34万円(令和8年4月1日施行の版)。",
  ],
  choices: [
    {
      segments: [
        "相続による不動産の取得に対しては、不動産取得税を課することができない。",
      ],
      correct: true,
      reasons: [
        { text: "相続による取得は非課税だから", correct: true },
        { text: "相続は税率が軽減されるだけだから", correct: false },
        { text: "相続人が居住する場合に限り非課税だから", correct: false },
      ],
      explanation:
        "相続による取得は、非課税です。根拠: 73条の7第1号",
    },
    {
      segments: [
        "不動産取得税の課税標準は、不動産を取得した時における不動産の価格である。",
      ],
      correct: true,
      reasons: [
        { text: "取得時の価格が課税標準だから", correct: true },
        { text: "実際の売買代金が常に課税標準だから", correct: false },
        { text: "取得の翌年の価格が課税標準だから", correct: false },
      ],
      explanation:
        "課税標準は、取得した時の不動産の価格です。根拠: 73条の13第1項",
    },
    {
      segments: [
        "家屋の改築をもって家屋の取得とみなして課税する場合、",
        "課税標準は、改築後の家屋全体の価格である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "改築では増加した価格が課税標準だから", correct: true },
        { text: "改築費の全額が課税標準だから", correct: false },
        { text: "改築は課税されないから", correct: false },
      ],
      explanation:
        "改築では、増加した価格が課税標準です。根拠: 73条の13第2項",
    },
    {
      segments: [
        "法人の合併による不動産の取得に対しては、不動産取得税を課することができない。",
      ],
      correct: true,
      reasons: [
        { text: "合併による取得は非課税だから", correct: true },
        { text: "合併は売買と同じ扱いだから", correct: false },
        { text: "吸収合併に限り課税されるから", correct: false },
      ],
      explanation:
        "合併による取得は、非課税です。根拠: 73条の7第2号",
    },
  ],
};
