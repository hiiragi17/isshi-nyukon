import type { Question } from "@/types";

/** q474 宅地建物取引士の業務処理の原則(宅建業法15条・15条の2・15条の3・31条の2)。Issue #1096 */
export const gyoumuGensoku3: Question = {
  id: "q474",
  topicId: "q298",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の5問 q470〜q474 も進めますか？」への返事。本人の言葉「いっし進めて」、依頼文「q470〜q474 を追加し、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。子イシューは #1096 の下に作ってください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q474 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "宅地建物取引士の業務処理の原則",
  law: "宅建業法15条・15条の2・15条の3・31条の2",
  scenario:
    "宅地建物取引士と宅地建物取引業者の義務について、次の記述を判定せよ。",
  lesson: [
    "宅建士の原則。取引の専門家として、購入者等の利益の保護と円滑な流通に資するよう公正・誠実に事務を行い、関連する業務の従事者との連携に努める(15条)。信用や品位を害する行為をしてはならない(15条の2)。",
    "能力と教育。宅建士は、知識と能力の維持向上に努める(15条の3)。業者は、従業者に必要な教育を行うよう努める(31条の2)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引士は、宅地建物取引業に関連する業務に従事する者との連携に努めなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "関連業務の従事者との連携は、宅建士の努力義務だから", correct: true },
        { text: "宅建士は、他の業務の従事者と関わってはならないから", correct: false },
        { text: "連携は、業者だけが負う義務だから", correct: false },
      ],
      explanation:
        "その通り(15条)。",
    },
    {
      segments: [
        "宅地建物取引士が、宅地建物取引士の信用又は品位を害するような行為をすることは、",
        "法律上は禁止されておらず、道徳上の問題にとどまる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "信用や品位を害する行為は、法律で禁止されているから", correct: true },
        { text: "禁止されるのは、業者の行為だけだから", correct: false },
        { text: "業務時間外の行為は、何をしても問題にならないから", correct: false },
      ],
      explanation:
        "誤り。禁止されています(15条の2)。",
    },
    {
      segments: [
        "宅地又は建物の取引に係る事務に必要な知識及び能力の維持向上について、宅地建物取引士は、",
        "努力義務も負わない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "知識と能力の維持向上は、宅建士の努力義務だから", correct: true },
        { text: "試験に合格すれば、能力は一生足りるとされるから", correct: false },
        { text: "維持向上の義務を負うのは、業者の代表者だけだから", correct: false },
      ],
      explanation:
        "誤り。努力義務を負います(15条の3)。",
    },
    {
      segments: [
        "宅地建物取引士は、宅地建物取引業の業務に従事するとき、",
        "依頼者の利益になるのであれば、公正さを欠く対応をしてもよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "宅建士は、公正かつ誠実に事務を行うとされているから", correct: true },
        { text: "宅建士は、相手方の利益だけを考えて行動するから", correct: false },
        { text: "公正さが必要なのは、重要事項の説明のときだけだから", correct: false },
      ],
      explanation:
        "誤り。公正かつ誠実に行います(15条)。",
    },
  ],
};
