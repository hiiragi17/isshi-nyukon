import type { Question } from "@/types";

/** q864 印紙税(印紙税法別表第一第17号)。Issue #1516 */
export const inshizei9: Question = {
  id: "q864",
  topicId: "q29",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の２０問を作って」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q864 参照",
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
  law: "印紙税法別表第一第17号",
  scenario:
    "金銭の受取書の印紙税に関して判定せよ。",
  lesson: [
    "受取書は第17号文書。受取金額5万円未満や営業に関しないものは非課税。売上代金の受取書は金額に応じた税額、それ以外は200円(別表第一)。",
  ],
  choices: [
    {
      segments: [
        "記載された受取金額が5万円未満の受取書には、印紙税が課されない。",
      ],
      correct: true,
      reasons: [
        { text: "5万円未満の受取書は非課税だから", correct: true },
        { text: "受取書は金額にかかわらず課税だから", correct: false },
        { text: "非課税は3万円未満だから", correct: false },
      ],
      explanation:
        "5万円未満の受取書は非課税です。根拠: 別表第一第17号非課税物件1",
    },
    {
      segments: [
        "営業に関しない受取書には、印紙税が課されない。",
      ],
      correct: true,
      reasons: [
        { text: "営業に関しない受取書は非課税だから", correct: true },
        { text: "個人の受取書も金額により課税だから", correct: false },
        { text: "非課税は国の受取書だけだから", correct: false },
      ],
      explanation:
        "営業に関しない受取書は非課税です。根拠: 別表第一第17号非課税物件2",
    },
    {
      segments: [
        "売上代金以外の金銭の受取書で、非課税に当たらないものは、1通につき200円の印紙税が課される。",
      ],
      correct: true,
      reasons: [
        { text: "売上代金以外の受取書は200円だから", correct: true },
        { text: "受取金額に応じて段階的に上がるから", correct: false },
        { text: "売上代金以外は非課税だから", correct: false },
      ],
      explanation:
        "売上代金でない受取書は、1通200円です。根拠: 別表第一第17号の2",
    },
    {
      segments: [
        "受取金額が5万円以上100万円以下の売上代金の受取書の印紙税は、",
        "1通につき400円である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "5万円以上100万円以下の税額は200円だから", correct: true },
        { text: "100万円以下は非課税だから", correct: false },
        { text: "100万円以下は600円だから", correct: false },
      ],
      explanation:
        "5万円以上100万円以下の売上代金の受取書は、200円です。根拠: 別表第一第17号の1",
    },
  ],
};
