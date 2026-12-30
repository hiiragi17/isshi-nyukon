import type { Question } from "@/types";

/** q425 免許の条件と更新(宅建業法3条・3条の2)。Issue #848 */
export const menkyoJouken3: Question = {
  id: "q425",
  topicId: "q297",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「true にしてレビューを通ったらマージまで進めてよい」(別セッションから中継)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q425 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "免許の条件と更新",
  law: "宅建業法3条・3条の2",
  scenario:
    "宅地建物取引業の免許に関する次の記述を判定せよ。",
  lesson: [
    "免許権者と有効期間。事務所が2以上の都道府県にあれば国土交通大臣、1つの都道府県内だけなら知事。有効期間は5年(3条)。",
    "更新と条件。満了日までに処分がないときは、処分まで従前の免許が有効。大臣も知事も、免許に条件を付けられる(3条4項・3条の2)。",
  ],
  choices: [
    {
      segments: [
        "二以上の都道府県の区域内に事務所を設置して宅地建物取引業を営もうとする者は、国土交通大臣の免許を受けなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "事務所が複数の都道府県にまたがると、大臣免許になるから", correct: true },
        { text: "主たる事務所のある都道府県知事の免許で足りるから", correct: false },
        { text: "事務所のある都道府県ごとに、知事の免許が必要だから", correct: false },
      ],
      explanation:
        "その通り(3条1項)。",
    },
    {
      segments: [
        "宅地建物取引業の免許の有効期間は、5年である。",
      ],
      correct: true,
      reasons: [
        { text: "有効期間は、5年と定められているから", correct: true },
        { text: "有効期間は、3年と定められているから", correct: false },
        { text: "免許に有効期間はないから", correct: false },
      ],
      explanation:
        "その通り(3条2項)。",
    },
    {
      segments: [
        "免許の更新の申請があった場合に、有効期間の満了の日までに処分がされないときは、従前の免許は、満了後も処分がされるまで効力を有する。",
      ],
      correct: true,
      reasons: [
        { text: "処分を待つ間、従前の免許が有効とされるから", correct: true },
        { text: "満了の日に、免許は当然に失効するから", correct: false },
        { text: "申請をした日に、更新されたとみなされるから", correct: false },
      ],
      explanation:
        "その通り(3条4項)。",
    },
    {
      segments: [
        "免許に条件を付けることができるのは、",
        "国土交通大臣だけであり、都道府県知事は条件を付けることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "知事も、免許に条件を付けることができるから", correct: true },
        { text: "知事が条件を付けるには、大臣の認可が必要だから", correct: false },
        { text: "条件を付けられるのは、更新のときに限られるから", correct: false },
      ],
      explanation:
        "誤り。知事も付けられます(3条の2第1項)。",
    },
  ],
};
