import type { Question } from "@/types";

/** q823 8種制限(手付・保全措置)(宅建業法39条・41条・41条の2)。Issue #1408 */
export const hachishuSeigen8: Question = {
  id: "q823",
  topicId: "q17",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「レビュー通ってるのならマージして次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q823 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "8種制限(手付・保全措置)",
  law: "宅建業法39条・41条・41条の2",
  scenario:
    "宅地建物取引業者Aが自ら売主となり、宅地建物取引業者でないBに建築工事完了前の建物を代金4,000万円で売る場合の手付金等に関して判定せよ。",
  lesson: [
    "未完成物件は、代金の5%以下かつ1,000万円以下なら保全不要。超えるときは保全措置の後でなければ受け取れない(41条)。手付は代金の10分の2まで(39条)。",
  ],
  choices: [
    {
      segments: [
        "Aが手付金として200万円を受領する場合、保全措置を講ずる必要はない。",
      ],
      correct: true,
      reasons: [
        { text: "200万円は代金の5%以下だから", correct: true },
        { text: "未完成物件は常に保全が必要だから", correct: false },
        { text: "10%以下なら必ず不要だから", correct: false },
      ],
      explanation:
        "200万円は4,000万円の5%ちょうどで、保全措置は不要です。根拠: 41条1項ただし書",
    },
    {
      segments: [
        "Aは、Bから手付として代金の額の10分の2を超える額を受領することはできない。",
      ],
      correct: true,
      reasons: [
        { text: "手付の上限は代金の10分の2だから", correct: true },
        { text: "保全すれば超えてもよいから", correct: false },
        { text: "上限は10分の1だから", correct: false },
      ],
      explanation:
        "手付は、保全措置をしても代金の10分の2までです。根拠: 39条1項",
    },
    {
      segments: [
        "保証保険契約による保全措置を講ずる場合、保険期間は、少なくとも契約の成立した時から建物の引渡しまでの期間でなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "保険期間の要件は引渡しまでだから", correct: true },
        { text: "契約から1年でよいから", correct: false },
        { text: "代金の支払までで足りるから", correct: false },
      ],
      explanation:
        "保険期間は、引渡しまでをカバーする必要があります。根拠: 41条3項2号",
    },
    {
      segments: [
        "Aが銀行との保証委託契約による保全措置を講じないで500万円の手付金を受領しようとするとき、",
        "Bは、支払を拒むことはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "保全措置を講じないときは支払わないことができるから", correct: true },
        { text: "手付は必ず支払うから", correct: false },
        { text: "催告すれば拒めるだけだから", correct: false },
      ],
      explanation:
        "保全措置がなければ、Bは手付金を払わなくてかまいません。根拠: 41条4項",
    },
  ],
};
