import type { Question } from "@/types";

/** q434 免許証の書換え・再交付・返納(宅建業法施行規則4条の2・4条の3・4条の4)。Issue #848 */
export const menkyoShou3: Question = {
  id: "q434",
  topicId: "q299",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「true にしてレビューを通ったらマージまで進めてよい」(別セッションから中継)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q434 参照",
  },
  lawVersion: {
    revisionId: "332M50004000012_20260401_507M60000802002",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "免許証の書換え・再交付・返納",
  law: "宅建業法施行規則4条の2・4条の3・4条の4",
  scenario:
    "宅地建物取引業者の免許証の手続に関する次の記述を判定せよ。",
  lesson: [
    "書換えと再交付。記載事項の変更は、免許証を添え、変更の届出と併せて書換えを申請する。亡失、滅失、汚損、破損は、遅滞なく再交付を申請する(4条の2・4条の3)。",
    "返納。廃業等の届出をする者は、大臣免許なら大臣に、知事免許なら知事に返納する(4条の4第2項)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者は、免許証を滅失し、又は破損したときは、遅滞なく、免許権者に免許証の再交付を申請しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "滅失や破損は、再交付の申請の事由だから", correct: true },
        { text: "再交付は、亡失した場合にだけ申請するから", correct: false },
        { text: "次の更新まで、申請しなくてよいから", correct: false },
      ],
      explanation:
        "その通り(4条の3第1項)。",
    },
    {
      segments: [
        "免許証の記載事項の変更による書換え交付の申請は、",
        "変更の届出とは別に、都合のよい時にすれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "書換えの申請は、変更の届出と併せてするから", correct: true },
        { text: "記載事項が変わっても、書換えは不要だから", correct: false },
        { text: "書換えは、免許の更新の時にするから", correct: false },
      ],
      explanation:
        "誤り。届出と併せて申請します(4条の2第1項)。",
    },
    {
      segments: [
        "都道府県知事の免許を受けた業者について廃業等の届出をする者は、",
        "免許証を国土交通大臣に返納しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "知事免許の免許証は、知事に返納するから", correct: true },
        { text: "廃業の場合は、返納が不要だから", correct: false },
        { text: "返納先は、事務所のある市町村長だから", correct: false },
      ],
      explanation:
        "誤り。知事に返納します(4条の4第2項)。",
    },
    {
      segments: [
        "免許証を汚損した宅地建物取引業者は、",
        "汚損の日から30日以内に再交付を申請すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "再交付の申請は、遅滞なくするから", correct: true },
        { text: "汚損では、再交付を申請できないから", correct: false },
        { text: "期限は、汚損の日から60日以内だから", correct: false },
      ],
      explanation:
        "誤り。遅滞なく申請します(4条の3第1項)。",
    },
  ],
};
