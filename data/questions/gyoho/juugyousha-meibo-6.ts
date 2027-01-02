import type { Question } from "@/types";

/** q811 従業者名簿の記載事項・標識の様式(宅建業法48条・施行規則17条の2・19条)。Issue #1408 */
export const juugyoushaMeibo6: Question = {
  id: "q811",
  topicId: "q75",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「レビュー通ってるのならマージして次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q811 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は宅地建物取引業法の版。宅地建物取引業法施行規則の版は 332M50004000012_20260401_507M60000802002。",
  },
  category: "宅建業法",
  topic: "従業者名簿の記載事項・標識の様式",
  law: "宅建業法48条・施行規則17条の2・19条",
  scenario:
    "宅地建物取引業者の従業者名簿と標識に関して判定せよ。",
  lesson: [
    "従業者名簿には、氏名、証明書の番号、主たる職務内容、宅建士かどうかの別、従業者となった年月日、従業者でなくなった年月日を記載し、最終の記載から10年間保存する(48条3項・規則17条の2)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者は、従業者名簿に、当該事務所の従業者となった年月日を記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "従業者となった年月日は記載事項だから", correct: true },
        { text: "記載するのは退職の年月日だけだから", correct: false },
        { text: "年月日は任意の記載だから", correct: false },
      ],
      explanation:
        "従業者となった年月日も、名簿の記載事項です。根拠: 48条3項・規則17条の2第1項",
    },
    {
      segments: [
        "従業者名簿の記載事項が電子計算機のファイルに記録され、必要に応じ事務所で紙面に明確に表示されるときは、その記録をもって名簿への記載に代えることができる。",
      ],
      correct: true,
      reasons: [
        { text: "電子ファイルで代えることが認められているから", correct: true },
        { text: "名簿は紙で作成しなければならないから", correct: false },
        { text: "免許権者の承認が必要だから", correct: false },
      ],
      explanation:
        "必要なときに事務所で紙に明確に表示できれば、電子データで代えられます。根拠: 規則17条の2第3項",
    },
    {
      segments: [
        "宅地建物取引業者は、事務所等及び国土交通省令で定める業務を行う場所ごとに、公衆の見やすい場所に、標識を掲げなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "標識の掲示は業者の義務だから", correct: true },
        { text: "主たる事務所にだけ掲げればよいから", correct: false },
        { text: "掲示は努力義務にすぎないから", correct: false },
      ],
      explanation:
        "事務所や定められた場所ごとに、見やすい所へ標識を掲げます。根拠: 50条1項",
    },
    {
      segments: [
        "宅地建物取引業者は、従業者名簿の閲覧を取引の関係者から請求された場合でも、",
        "個人情報を含むので、閲覧を拒むことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "請求があれば閲覧に供しなければならないから", correct: true },
        { text: "宅建士の分だけ閲覧させればよいから", correct: false },
        { text: "裁判所の命令がある場合に限るから", correct: false },
      ],
      explanation:
        "取引の関係者から請求されたら、従業者名簿を見せます。根拠: 48条4項",
    },
  ],
};
