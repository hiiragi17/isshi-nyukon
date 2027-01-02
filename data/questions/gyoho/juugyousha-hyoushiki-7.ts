import type { Question } from "@/types";

/** q801 従業者証明書・名簿・帳簿・標識(宅建業法48条・49条)。Issue #1408 */
export const juugyoushaHyoushiki7: Question = {
  id: "q801",
  topicId: "q38",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q801 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "従業者証明書・名簿・帳簿・標識",
  law: "宅建業法48条・49条",
  scenario:
    "従業者証明書、従業者名簿及び帳簿に関して判定せよ。",
  lesson: [
    "業者は、従業者に証明書を携帯させなければ業務に従事させてはならない。従業者は、取引の関係者の請求があれば提示する。名簿と帳簿は事務所ごとに備える。名簿は取引の関係者の請求があれば閲覧させる(48条・49条)。",
  ],
  choices: [
    {
      segments: [
        "従業者は、取引の関係者の請求があったときは、従業者証明書を提示しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "請求があれば証明書の提示義務があるから", correct: true },
        { text: "重要事項の説明のときに限るから", correct: false },
        { text: "提示は業者の承諾が必要だから", correct: false },
      ],
      explanation:
        "取引の関係者に求められたら、従業者証明書を見せます。根拠: 48条2項",
    },
    {
      segments: [
        "業者は、従業者名簿を、",
        "主たる事務所にまとめて備えておけば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "事務所ごとに備えなければならないから", correct: true },
        { text: "宅建士のいる事務所に限り備えるから", correct: false },
        { text: "本店と案内所に備えるから", correct: false },
      ],
      explanation:
        "従業者名簿は、事務所ごとに備えます。根拠: 48条3項",
    },
    {
      segments: [
        "業者は、取引の関係者から請求があったときは、従業者名簿を閲覧させなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "名簿は取引関係者の請求で閲覧させるから", correct: true },
        { text: "名簿は行政庁だけが見られるから", correct: false },
        { text: "請求は書面に限るから", correct: false },
      ],
      explanation:
        "取引の関係者に求められたら、名簿を閲覧させます。根拠: 48条4項",
    },
    {
      segments: [
        "業者は、事務所ごとに帳簿を備え、取引のあったつど、年月日や物件の所在・面積などを記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "帳簿は事務所ごとに取引のつど記載するから", correct: true },
        { text: "年度末にまとめて記載すればよいから", correct: false },
        { text: "主たる事務所だけに備えるから", correct: false },
      ],
      explanation:
        "帳簿は事務所ごとに備え、取引のつど書きます。根拠: 49条",
    },
  ],
};
