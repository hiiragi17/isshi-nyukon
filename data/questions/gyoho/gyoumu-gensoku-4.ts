import type { Question } from "@/types";

/** q603 宅建士の業務処理の原則と努力義務(宅建業法15条・15条の2・15条の3・31条の2)。Issue #1196 */
export const gyoumuGensoku4: Question = {
  id: "q603",
  topicId: "q298",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q603 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "宅建士の業務処理の原則と努力義務",
  law: "宅建業法15条・15条の2・15条の3・31条の2",
  scenario:
    "宅建士の義務と宅建業者の教育に関して、次の記述を判定せよ。",
  lesson: [
    "宅建士。購入者等の利益の保護と円滑な流通に資するよう、公正かつ誠実に事務を行い、関連業務の従事者と連携に努める(15条)。信用や品位を害する行為は禁止(15条の2)。",
    "教育。宅建士は知識と能力の維持向上に努め(15条の3)、業者は従業者への教育に努める(31条の2)。",
  ],
  choices: [
    {
      segments: [
        "宅建士は、宅建業の業務に従事するときは、購入者等の利益の保護に資するよう、公正かつ誠実に事務を行わなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "業務処理の原則として定められているから", correct: true },
        { text: "依頼者の利益だけを考えるから", correct: false },
        { text: "業者の指示が優先するから", correct: false },
      ],
      explanation:
        "その通り(15条)。",
    },
    {
      segments: [
        "宅建士は、宅地や建物の取引に係る事務に必要な知識及び能力の維持向上について、",
        "法律上の定めはなく、宅建業者の指示があるときに限って努めればよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "宅建士自身の努力義務が定められているから", correct: true },
        { text: "業者だけの義務だから", correct: false },
        { text: "更新時の講習だけでよいから", correct: false },
      ],
      explanation:
        "誤り。宅建士は維持向上に努めなければなりません(15条の3)。",
    },
    {
      segments: [
        "宅建士の信用又は品位を害する行為の禁止は、",
        "宅建業の業務に関する行為に限られ、勤務時間外の行為には及ばない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "業務外の行為にも及ぶと解されるから", correct: true },
        { text: "業務中だけが対象だから", correct: false },
        { text: "刑事罰がある行為だけだから", correct: false },
      ],
      explanation:
        "誤り。15条の2は業務中に限定せず、信用や品位を害する行為を禁じています。",
    },
    {
      segments: [
        "宅建業者による従業者への教育は、",
        "宅建士の資格を持つ従業者だけを対象にすれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "従業者全体が対象だから", correct: true },
        { text: "宅建士だけでよいから", correct: false },
        { text: "新入社員だけでよいから", correct: false },
      ],
      explanation:
        "誤り。従業者に対し必要な教育を行うよう努めます(31条の2)。",
    },
  ],
};
