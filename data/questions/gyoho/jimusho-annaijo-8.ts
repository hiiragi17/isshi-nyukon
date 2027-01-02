import type { Question } from "@/types";

/** q836 事務所・案内所の規制(宅建業法50条2項・施行規則19条3項)。Issue #1516 */
export const jimushoAnnaijo8: Question = {
  id: "q836",
  topicId: "q33",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q836 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は宅地建物取引業法の版。宅地建物取引業法施行規則の版は 332M50004000012_20260401_507M60000802002。",
  },
  category: "宅建業法",
  topic: "事務所・案内所の規制",
  law: "宅建業法50条2項・施行規則19条3項",
  scenario:
    "甲県知事の免許を受けた宅地建物取引業者Aが、乙県内に、10区画以上の一団の宅地の分譲の案内所を設置して契約の締結を行う場合の届出に関して判定せよ。",
  lesson: [
    "契約の締結などを行う案内所は、業務開始の10日前までに、免許権者と所在地の知事の両方に届け出る。所在地、業務内容、期間、専任の宅建士の氏名を届け出る(50条2項)。",
  ],
  choices: [
    {
      segments: [
        "Aは、案内所で業務を開始する日の10日前までに、届出をしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "届出の期限は業務開始の10日前だから", correct: true },
        { text: "届出は開始の2週間後までだから", correct: false },
        { text: "届出は開始の前日でよいから", correct: false },
      ],
      explanation:
        "届出は、業務を始める日の10日前までです。根拠: 規則19条3項",
    },
    {
      segments: [
        "Aは、案内所の届出を、",
        "甲県知事に対してすれば足り、乙県知事に対する届出は必要ない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "免許権者と所在地の知事の両方に届け出るから", correct: true },
        { text: "乙県知事にだけ届け出ればよいから", correct: false },
        { text: "届出先は国土交通大臣だけだから", correct: false },
      ],
      explanation:
        "甲県知事と乙県知事の両方に届け出ます。根拠: 50条2項",
    },
    {
      segments: [
        "Aが届け出なければならない事項には、",
        "案内所で業務に従事する者全員の氏名が含まれる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "氏名を届け出るのは専任の宅建士だから", correct: true },
        { text: "届け出るのは代表者の氏名だけだから", correct: false },
        { text: "氏名は一切届け出ないから", correct: false },
      ],
      explanation:
        "氏名の届出が必要なのは、専任の宅建士です。根拠: 50条2項",
    },
    {
      segments: [
        "Aが届け出なければならない事項には、",
        "案内所で業務を行う期間は含まれない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "業務を行う期間も届出事項だから", correct: true },
        { text: "期間は口頭で伝えれば足りるから", correct: false },
        { text: "期間は標識に書けば届出が不要だから", correct: false },
      ],
      explanation:
        "届出には、業務を行う期間も含まれます。根拠: 50条2項",
    },
  ],
};
