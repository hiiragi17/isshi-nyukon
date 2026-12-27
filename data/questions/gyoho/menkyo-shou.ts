import type { Question } from "@/types";

/** q299 宅地建物取引業者免許証の手続(○3つ) */
export const menkyoShou: Question = {
  id: "q299",
  topicId: "q299",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #913)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにして」で verified: true にした。人は原文を確認していない。記録は docs/verification/gyoho-verification.md の q299",
  },
  lawVersion: {
    revisionId: "332M50004000012_20260401_507M60000802002",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "宅建業法",
  topic: "免許証の書換え・再交付・返納",
  law: "宅地建物取引業法施行規則4条の2・4条の3・4条の4",
  scenario: "宅地建物取引業者の免許証の手続について、次の記述を判定せよ。",
  lesson: [
    "免許証の記載事項が変わったら、免許証を添え、変更の届出と併せて書換え交付を申請する。",
    "免許証をなくしたり、汚したりしたら、遅れずに再交付を申請する。",
    "免許換えで従前の免許が効力を失ったとき、法66条か67条1項で免許を取り消されたとき、なくした免許証を見つけたときは、遅れずに返納する。廃業等の届出をする人も返納する。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者は、免許証の記載事項に変更を生じたときは、",
        "その免許証を添え、変更の届出と併せて、免許証の書換え交付を申請しなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "記載事項が変わったら、変更の届出と併せて書換え交付を申請するから",
          correct: true,
        },
        {
          text: "変更の届出をすれば、免許証は自動的に書き換わるから",
          correct: false,
        },
        {
          text: "免許証は、次の更新まで書き換えられないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(規則4条の2第1項)。",
    },
    {
      segments: [
        "宅地建物取引業者は、免許証を亡失したときは、",
        "遅滞なく、免許権者に免許証の再交付を申請しなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "免許証をなくしたら、再交付の申請が必要だから",
          correct: true,
        },
        {
          text: "再交付は、希望する場合だけ申請すればよいから",
          correct: false,
        },
        {
          text: "免許証をなくすと、免許の効力が失われるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(規則4条の3第1項)。",
    },
    {
      segments: [
        "宅地建物取引業者は、免許証の再交付を受けた後に、亡失した免許証を発見した場合、",
        "発見した免許証は、返納せずに自分で破棄すればよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "亡失した免許証を発見したときは、免許権者に返納するから",
          correct: true,
        },
        {
          text: "再交付後の古い免許証は、自分で処分すると定められているから",
          correct: false,
        },
        {
          text: "発見した免許証は、予備として保管すると定められているから",
          correct: false,
        },
      ],
      explanation:
        "誤り。遅滞なく返納します(規則4条の4第1項3号)。",
    },
    {
      segments: [
        "宅地建物取引業者は、宅地建物取引業法66条又は67条1項の規定により免許を取り消されたときは、",
        "遅滞なく、その免許を受けた国土交通大臣又は都道府県知事に免許証を返納しなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "66条か67条1項で免許を取り消されたら、免許証を返納するから",
          correct: true,
        },
        {
          text: "取り消された免許証は、返納しなくてよいから",
          correct: false,
        },
        {
          text: "返納は、次の免許を申請するときにすればよいから",
          correct: false,
        },
      ],
      explanation:
        "その通り(規則4条の4第1項2号)。",
    },
  ],
};
