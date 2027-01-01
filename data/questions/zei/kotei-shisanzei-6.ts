import type { Question } from "@/types";

/** q785 固定資産税(地方税法343条・351条・359条)。Issue #1408 */
export const koteiShisanzei6: Question = {
  id: "q785",
  topicId: "q28",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「業法と税を優先して作る」(2027-01-01)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q785 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000226_20260401_508AC0000000002",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "固定資産税",
  law: "地方税法343条・351条・359条",
  scenario:
    "固定資産税に関して判定せよ。",
  lesson: [
    "納税義務者は原則として所有者(質権や100年を超える地上権の土地は質権者・地上権者)。免税点は土地30万円、家屋20万円、償却資産150万円。賦課期日は1月1日。",
  ],
  choices: [
    {
      segments: [
        "質権の目的である土地については、固定資産税は質権者に課される。",
      ],
      correct: true,
      reasons: [
        { text: "質権の土地は質権者が納税義務者だから", correct: true },
        { text: "常に所有者に課されるから", correct: false },
        { text: "質権者と所有者が折半するから", correct: false },
      ],
      explanation:
        "質権の目的の土地は、質権者に課税します。根拠: 343条1項",
    },
    {
      segments: [
        "存続期間が50年の地上権が設定された土地については、",
        "固定資産税は地上権者に課される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "地上権者に課すのは100年より長い場合だから", correct: true },
        { text: "地上権の土地は非課税だから", correct: false },
        { text: "存続期間が30年超なら地上権者だから", correct: false },
      ],
      explanation:
        "地上権者に課すのは、100年より長い地上権の場合です。根拠: 343条1項",
    },
    {
      segments: [
        "同一の者が同一の市町村内に所有する土地の課税標準となるべき額が25万円の場合、",
        "財政上その他特別の必要がなくても、固定資産税が課される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "土地の免税点30万円に満たないから", correct: true },
        { text: "土地の免税点は20万円だから", correct: false },
        { text: "土地には免税点がないから", correct: false },
      ],
      explanation:
        "土地は30万円未満なら、原則として課税されません。根拠: 351条",
    },
    {
      segments: [
        "固定資産税の賦課期日は、",
        "当該年度の初日の属する年の4月1日である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "賦課期日は1月1日だから", correct: true },
        { text: "納税通知書の交付日だから", correct: false },
        { text: "12月31日だから", correct: false },
      ],
      explanation:
        "賦課期日は1月1日です。根拠: 359条",
    },
  ],
};
