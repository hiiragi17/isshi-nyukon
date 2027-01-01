import type { Question } from "@/types";

/** q752 従業者証明書・名簿・帳簿・標識(宅建業法48条〜50条、施行規則17条の2・18条・19条)。Issue #1408 */
export const juugyoushaHyoushiki6: Question = {
  id: "q752",
  topicId: "q38",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「問題の続きも進めて」(2027-01-01。別のセッションに書かれ、このセッションに伝えられた指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q752 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は宅地建物取引業法の版。宅地建物取引業法施行規則の版は 332M50004000012_20260401_507M60000802002。",
  },
  category: "宅建業法",
  topic: "従業者証明書・名簿・帳簿・標識",
  law: "宅建業法48条〜50条、施行規則17条の2・18条・19条",
  scenario:
    "宅地建物取引業者の従業者名簿、帳簿、届出に関して判定せよ。",
  lesson: [
    "従業者証明書の携帯(48条1項)、事務所ごとの名簿と帳簿(48条3項・49条)、専任の宅建士を置くべき案内所などの事前の届出(50条2項)がある。",
  ],
  choices: [
    {
      segments: [
        "従業者名簿には、従業者の氏名や従業者証明書の番号のほか、宅地建物取引士であるか否かの別を記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "宅建士かどうかの別は名簿の記載事項だから", correct: true },
        { text: "氏名と住所だけを書けば足りるから", correct: false },
        { text: "宅建士は別の名簿に書くから", correct: false },
      ],
      explanation:
        "宅建士かどうかの別も、従業者名簿の記載事項です。根拠: 48条3項・施行規則17条の2第1項2号",
    },
    {
      segments: [
        "帳簿の記載事項を電子計算機のファイルに記録し、必要に応じて事務所で紙面に明確に表示できる場合でも、",
        "紙の帳簿にも記載しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "ファイルの記録で帳簿の記載に代えられるから", correct: true },
        { text: "電子の記録は一切認められないから", correct: false },
        { text: "紙と電子の両方が常に必要だから", correct: false },
      ],
      explanation:
        "紙面に明確に表示できれば、ファイルの記録で代えられます。根拠: 施行規則18条2項",
    },
    {
      segments: [
        "専任の宅地建物取引士を置くべき案内所で業務を行うための届出は、",
        "業務を開始する日の5日前までにすれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "届出は開始の10日前までだから", correct: true },
        { text: "開始の後、遅滞なく届け出ればよいから", correct: false },
        { text: "開始の30日前までに必要だから", correct: false },
      ],
      explanation:
        "届出は、業務を開始する日の10日前までです。根拠: 50条2項・施行規則19条3項",
    },
    {
      segments: [
        "宅建業者は、従業者について、",
        "従業者名簿に記載していれば、従業者証明書を携帯させずに業務に従事させることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "証明書を携帯させなければ業務に従事させられないから", correct: true },
        { text: "宅建士証があれば全員が不要だから", correct: false },
        { text: "事務所の中の業務なら不要と定められているから", correct: false },
      ],
      explanation:
        "従業者証明書を携帯させなければ、業務をさせられません。根拠: 48条1項",
    },
  ],
};
