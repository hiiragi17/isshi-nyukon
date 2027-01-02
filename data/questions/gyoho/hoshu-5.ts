import type { Question } from "@/types";

/** q859 報酬額の制限(宅建業法46条)。Issue #1516 */
export const hoshu5: Question = {
  id: "q859",
  topicId: "q5",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の２０問を作って」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q859 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "報酬額の制限",
  law: "宅建業法46条",
  scenario:
    "宅地建物取引業者の報酬に関して判定せよ。",
  lesson: [
    "代理や媒介の報酬は国土交通大臣が定め、告示する。業者は定めの額を超えて受けてはならず、事務所ごとに公衆の見やすい場所に掲示する(46条)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者は、その事務所ごとに、公衆の見やすい場所に、国土交通大臣が定めた報酬の額を掲示しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "報酬の額は事務所ごとに掲示するから", correct: true },
        { text: "掲示は主たる事務所だけでよいから", correct: false },
        { text: "掲示は依頼者が求めたときだけだから", correct: false },
      ],
      explanation:
        "報酬の額は、事務所ごとに見やすい場所に掲示します。根拠: 46条4項",
    },
    {
      segments: [
        "宅地建物取引業者は、国土交通大臣が定めた額を超えて報酬を受けてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "定めの額を超えて受けられないから", correct: true },
        { text: "依頼者が承諾すれば超えられるから", correct: false },
        { text: "超過分は寄付として受けられるから", correct: false },
      ],
      explanation:
        "定められた額を超える報酬は受けられません。根拠: 46条2項",
    },
    {
      segments: [
        "国土交通大臣は、報酬の額を定めたときは、これを告示しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "定めた額は告示するから", correct: true },
        { text: "定めた額は業者にだけ通知するから", correct: false },
        { text: "定めた額は都道府県知事が公表するから", correct: false },
      ],
      explanation:
        "大臣は、定めた報酬の額を告示します。根拠: 46条3項",
    },
    {
      segments: [
        "貸借の媒介の報酬の額は、",
        "業者と依頼者の合意により自由に定めることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "貸借の報酬も大臣の定めによるから", correct: true },
        { text: "貸借は宅建業ではないから", correct: false },
        { text: "貸借の報酬は知事が定めるから", correct: false },
      ],
      explanation:
        "貸借の代理や媒介の報酬も、大臣の定める額に従います。根拠: 46条1項・2項",
    },
  ],
};
