import type { Question } from "@/types";

/** q696 従業者名簿の記載事項・標識の様式(宅建業法48条・施行規則17条の2)。Issue #1302 */
export const juugyoushaMeibo5: Question = {
  id: "q696",
  topicId: "q75",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q696 参照",
  },
  lawVersion: {
    revisionId: "332M50004000012_20260401_507M60000802002",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "従業者名簿の記載事項・標識の様式",
  law: "宅建業法48条・施行規則17条の2",
  scenario:
    "従業者名簿に関して判定せよ。",
  lesson: [
    "名簿には、従業者の氏名・従業者証明書の番号のほか、主な職務内容、宅建士か否か、従業者となった日、やめた日を書く(48条3項、規則17条の2第1項)。",
    "名簿は最後の記載をした日から10年間保存する(規則17条の2第4項)。",
  ],
  choices: [
    {
      segments: [
        "従業者名簿は、最終の記載をした日から10年間保存しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "名簿の保存期間は10年だから", correct: true },
        { text: "5年だから", correct: false },
        { text: "7年だから", correct: false },
      ],
      explanation:
        "名簿は、最後の記載から10年間保存します。根拠: 規則17条の2第4項",
    },
    {
      segments: [
        "従業者名簿には、従業者の主たる職務内容は、",
        "記載する必要がない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "主たる職務内容は記載事項だから", correct: true },
        { text: "職務内容は帳簿に書くから", correct: false },
        { text: "宅建士だけ記載するから", correct: false },
      ],
      explanation:
        "主な職務内容も名簿に書きます。根拠: 規則17条の2第1項1号",
    },
    {
      segments: [
        "従業者名簿には、従業者が宅地建物取引士であるかどうかは、",
        "記載する必要がない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "宅建士か否かの別も記載事項だから", correct: true },
        { text: "宅建士の別は標識に書くから", correct: false },
        { text: "専任だけ記載するから", correct: false },
      ],
      explanation:
        "宅建士かどうかも名簿に書きます。根拠: 規則17条の2第1項2号",
    },
    {
      segments: [
        "従業者でなくなったときは、",
        "名簿から氏名を削除し、その年月日は記載しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "従業者でなくなった年月日も記載事項だから", correct: true },
        { text: "退職者は名簿に残せないから", correct: false },
        { text: "年月日は任意だから", correct: false },
      ],
      explanation:
        "退職した日も名簿に記載します。根拠: 規則17条の2第1項4号",
    },
  ],
};
