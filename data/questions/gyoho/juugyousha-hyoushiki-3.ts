import type { Question } from "@/types";

/** q412 従業者証明書・名簿・帳簿・標識(宅建業法48条・49条、施行規則17条の2)。Issue #848 */
export const juugyoushaHyoushiki3: Question = {
  id: "q412",
  topicId: "q38",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「確認してtrueにして」(別セッションから中継)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q412 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は宅建業法の版。施行規則の版は 332M50004000012_20260401_507M60000802002。",
  },
  category: "宅建業法",
  topic: "従業者証明書・名簿・帳簿・標識",
  law: "宅建業法48条・49条、施行規則17条の2",
  scenario:
    "宅建業者Aの従業者証明書・従業者名簿・帳簿に関する次の記述を判定せよ。",
  lesson: [
    "従業者。証明書を携帯させ、関係者の請求があれば提示する。名簿は事務所ごとに備え、請求があれば閲覧させる(48条)。名簿の保存は最終の記載から10年(施行規則17条の2第4項)。",
    "帳簿。事務所ごとに備え、取引があったつど記載する(49条)。",
  ],
  choices: [
    {
      segments: [
        "Aの従業者は、取引の関係者から請求があったときは、従業者証明書を提示しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "請求があれば、提示する義務があるから", correct: true },
        { text: "提示するのは、重要事項の説明のときだけだから", correct: false },
        { text: "宅建士でない従業者は、提示しなくてよいから", correct: false },
      ],
      explanation:
        "その通り(48条2項)。",
    },
    {
      segments: [
        "Aは、取引の関係者から請求があったときは、従業者名簿をその者の閲覧に供しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "名簿は、関係者の請求があれば閲覧させるから", correct: true },
        { text: "名簿は個人情報なので、閲覧させてはならないから", correct: false },
        { text: "閲覧させるのは、行政庁の職員だけだから", correct: false },
      ],
      explanation:
        "その通り(48条4項)。",
    },
    {
      segments: [
        "Aは、事務所ごとに業務に関する帳簿を備え、宅建業に関し取引のあったつど、その年月日などの事項を記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "帳簿は、事務所ごとに備え、取引のつど記載するから", correct: true },
        { text: "帳簿は、主たる事務所にまとめて備えればよいから", correct: false },
        { text: "帳簿は、事業年度の末日にまとめて記載すればよいから", correct: false },
      ],
      explanation:
        "その通り(49条)。",
    },
    {
      segments: [
        "Aは、従業者名簿を、",
        "最終の記載をした日から5年間保存すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "名簿の保存期間は10年だから", correct: true },
        { text: "名簿の保存期間は3年だから", correct: false },
        { text: "名簿は、退職者の分を直ちに廃棄してよいから", correct: false },
      ],
      explanation:
        "誤り。10年間の保存が必要です(施行規則17条の2第4項)。",
    },
  ],
};
