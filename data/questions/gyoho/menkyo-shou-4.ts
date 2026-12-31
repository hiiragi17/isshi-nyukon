import type { Question } from "@/types";

/** q609 免許換えと従前の免許の効力(宅建業法7条)。Issue #1196 */
export const menkyoShou4: Question = {
  id: "q609",
  topicId: "q299",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q609 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "免許換えと従前の免許の効力",
  law: "宅建業法7条",
  scenario:
    "宅建業者の免許換えに関して、次の記述を判定せよ。",
  lesson: [
    "免許換え。事務所の設置状況が変わって、別の大臣や知事の免許を受けると、従前の免許は効力を失う(7条1項)。",
    "申請中の扱い。期間満了までに処分がされないときは、従前の免許が処分まで効力を持つ(7条2項・3条4項)。",
  ],
  choices: [
    {
      segments: [
        "甲県知事の免許を受けた業者が、甲県内の事務所を廃止して乙県内にだけ事務所を設け、乙県知事の免許を受けたときは、甲県知事の免許は効力を失う。",
      ],
      correct: true,
      reasons: [
        { text: "別の知事の免許を受けると従前の免許は失効するから", correct: true },
        { text: "両方の免許が併存するから", correct: false },
        { text: "事務所の廃止の届出で足りるから", correct: false },
      ],
      explanation:
        "その通り(7条1項2号)。",
    },
    {
      segments: [
        "甲県知事の免許を受けた業者が、乙県にも事務所を設けて営業する場合、",
        "甲県知事の免許に加えて、乙県知事の免許を受ければよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "大臣の免許に換えるから", correct: true },
        { text: "県ごとに免許を受けるから", correct: false },
        { text: "届出だけでよいから", correct: false },
      ],
      explanation:
        "誤り。2以上の都道府県に事務所を置くと国土交通大臣の免許です(3条1項・7条1項3号)。",
    },
    {
      segments: [
        "免許換えの申請をした場合で、従前の免許の有効期間の満了の日までに処分がされないときは、従前の免許は、満了後も処分がされるまで効力を有する。",
      ],
      correct: true,
      reasons: [
        { text: "3条4項が準用されるから", correct: true },
        { text: "申請で直ちに失効するから", correct: false },
        { text: "仮免許が交付されるから", correct: false },
      ],
      explanation:
        "その通り(7条2項・3条4項)。",
    },
    {
      segments: [
        "国土交通大臣の免許を受けた業者が、一の都道府県の区域内にだけ事務所を有することとなり、知事の免許を受けたときは、大臣の免許は効力を失う。",
      ],
      correct: true,
      reasons: [
        { text: "免許換えで従前の免許は失効するから", correct: true },
        { text: "大臣の免許は残るから", correct: false },
        { text: "知事の免許は不要だから", correct: false },
      ],
      explanation:
        "その通り(7条1項1号)。",
    },
  ],
};
