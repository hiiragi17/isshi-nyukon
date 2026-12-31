import type { Question } from "@/types";

/** q639 業務処理の原則と従業者の教育(宅建業法15条・31条・31条の2)。Issue #1302 */
export const gyoumuGensoku5: Question = {
  id: "q639",
  topicId: "q298",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q639 参照",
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
    "宅地建物取引士と宅地建物取引業者の業務の原則に関して、次の記述を判定せよ。",
  lesson: [
    "取引士。業務に従事するときは、公正かつ誠実に事務を行い、関連業務の従事者と連携に努める(15条)。信用を害する行為はしてはならない(15条の2)。",
    "業者。信義を旨とし誠実に業務を行う(31条1項)。従業者への必要な教育は努力義務である(31条の2)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者は、取引の関係者に対し、信義を旨とし、誠実にその業務を行わなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "法律上の業務処理の原則だから", correct: true },
        { text: "依頼者だけに対する義務だから", correct: false },
        { text: "努力義務にすぎないから", correct: false },
      ],
      explanation:
        "信義と誠実は、法律上の義務です。根拠: 31条1項",
    },
    {
      segments: [
        "宅地建物取引士は、宅地建物取引業の業務に従事するときは、",
        "依頼者の利益のためであれば、公正でない事務を行ってもよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "公正かつ誠実に行う義務があるから", correct: true },
        { text: "依頼者の利益が最優先だから", correct: false },
        { text: "業者の指示に従えばよいから", correct: false },
      ],
      explanation:
        "公正かつ誠実に事務をします。根拠: 15条",
    },
    {
      segments: [
        "宅地建物取引業者は、従業者に対する教育について、",
        "必要な教育を行う努力義務も負わない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "教育の努力義務があるから", correct: true },
        { text: "教育は団体の義務だから", correct: false },
        { text: "宅建士には教育不要だから", correct: false },
      ],
      explanation:
        "業者は、従業者への教育に努めます。根拠: 31条の2",
    },
    {
      segments: [
        "宅地建物取引士が、宅地建物取引業に関連する業務の従事者との連携について、",
        "何ら努力する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "連携に努める義務があるから", correct: true },
        { text: "連携は業者の義務だから", correct: false },
        { text: "連携は任意の協定だから", correct: false },
      ],
      explanation:
        "取引士は、関係する業務の人との連携に努めます。根拠: 15条",
    },
  ],
};
