import type { Question } from "@/types";

/** q817 業務処理の原則と従業者の教育(宅建業法15条・31条・31条の2)。Issue #1408 */
export const gyoumuGensoku6: Question = {
  id: "q817",
  topicId: "q298",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「レビュー通ってるのならマージして次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q817 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "業務処理の原則と従業者の教育",
  law: "宅建業法15条・31条・31条の2",
  scenario:
    "宅地建物取引業者と宅地建物取引士の業務処理の原則に関して判定せよ。",
  lesson: [
    "業者は取引の関係者に信義誠実に業務を行い(31条1項)、従業者への教育に努める(31条の2)。宅建士は公正かつ誠実に事務を行い、関連業務の従事者との連携に努める(15条)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引士は、宅地建物取引業の業務に従事するときは、購入者等の利益の保護及び円滑な宅地又は建物の流通に資するよう、公正かつ誠実に事務を行わなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "宅建士の業務処理の原則だから", correct: true },
        { text: "依頼者の利益だけを考えればよいから", correct: false },
        { text: "努力義務にとどまるから", correct: false },
      ],
      explanation:
        "宅建士は、公正かつ誠実に事務を行います。根拠: 15条",
    },
    {
      segments: [
        "宅地建物取引業者は、従業者に対する必要な教育を行わなかった場合、",
        "教育は法律上の義務ではないから、努力する必要もない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "必要な教育を行う努力義務があるから", correct: true },
        { text: "教育は保証協会だけの役割だから", correct: false },
        { text: "宅建士には教育が不要だから", correct: false },
      ],
      explanation:
        "業者は、従業者に必要な教育をするよう努めます。根拠: 31条の2",
    },
    {
      segments: [
        "宅地建物取引業者が信義を旨とし誠実に業務を行う相手は、",
        "依頼者に限られる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相手方を含む取引の関係者だから", correct: true },
        { text: "契約を結んだ者に限るから", correct: false },
        { text: "消費者に限るから", correct: false },
      ],
      explanation:
        "信義誠実の義務は、取引の関係者すべてに対するものです。根拠: 31条1項",
    },
    {
      segments: [
        "宅地建物取引業者は、取引一任代理等を行うに当たって、",
        "投機的な取引を促すよう配慮しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "投機的取引の抑制が図られるよう配慮するから", correct: true },
        { text: "配慮の定めはないから", correct: false },
        { text: "依頼者の指示があれば自由だから", correct: false },
      ],
      explanation:
        "取引一任代理では、投機的な取引を抑えるよう配慮します。根拠: 31条2項",
    },
  ],
};
