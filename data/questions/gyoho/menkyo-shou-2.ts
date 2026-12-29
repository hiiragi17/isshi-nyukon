import type { Question } from "@/types";

/** q394 免許証の書換え・再交付・返納(宅地建物取引業法7条1項・施行規則4条の2・4条の3・4条の4)。Issue #848 */
export const menkyoShou2: Question = {
  id: "q394",
  topicId: "q299",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「q390〜q394をtrueにして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q394 参照",
  },
  lawVersion: {
    revisionId: "332M50004000012_20260401_507M60000802002",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は施行規則の版。法7条1項の版は 327AC1000000176_20260401_507AC0000000068。",
  },
  category: "宅建業法",
  topic: "免許証の書換え・再交付・返納",
  law: "宅地建物取引業法7条1項・施行規則4条の2・4条の3・4条の4",
  scenario:
    "宅地建物取引業者の免許証の手続について、次の記述を判定せよ。",
  lesson: [
    "書換えと再交付。記載事項が変わったら、免許証を添え、変更の届出と併せて書換え交付を申請する(規則4条の2第1項)。汚損や破損で再交付を申請するときは、その免許証を添える(規則4条の3第2項)。",
    "返納。免許換えで従前の免許が効力を失ったときなどは、遅れずに返納する(法7条1項・規則4条の4第1項)。廃業等の届出をする人も返納する(同条2項)。",
  ],
  choices: [
    {
      segments: [
        "免許証を汚損した宅地建物取引業者が再交付を申請するときは、汚損した免許証を添えてしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "汚損や破損の場合は、その免許証を添えて申請するから", correct: true },
        { text: "汚損した免許証は、申請の前に破棄するから", correct: false },
        { text: "添えるのは、免許証の写しだけでよいから", correct: false },
      ],
      explanation:
        "その通り(規則4条の3第2項)。",
    },
    {
      segments: [
        "宅地建物取引業者が、免許証の記載事項の変更により書換え交付を申請するときは、",
        "免許証を添える必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "書換え交付の申請には、免許証を添えるから", correct: true },
        { text: "新しい免許証ができるまで、手元に残すと定められているから", correct: false },
        { text: "添えるのは、大臣免許の場合だけだから", correct: false },
      ],
      explanation:
        "誤り。免許証を添えて申請します(規則4条の2第1項)。",
    },
    {
      segments: [
        "国土交通大臣の免許を受けた宅地建物取引業者について廃業等の届出をする者は、",
        "免許証を返納する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "廃業等の届出をする者は、免許証を返納するから", correct: true },
        { text: "廃業すれば、免許証は自分で処分してよいから", correct: false },
        { text: "返納するのは、免許を取り消された場合だけだから", correct: false },
      ],
      explanation:
        "誤り。国土交通大臣に返納します(規則4条の4第2項)。",
    },
    {
      segments: [
        "免許換えにより従前の免許が効力を失った場合、",
        "従前の免許証は、次の更新の時まで手元に保管しておけばよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "効力を失った免許証は、遅滞なく返納するから", correct: true },
        { text: "従前の免許証は、予備として保管すると定められているから", correct: false },
        { text: "従前の免許証は、自分で破棄すると定められているから", correct: false },
      ],
      explanation:
        "誤り。遅滞なく返納します(規則4条の4第1項1号)。",
    },
  ],
};
