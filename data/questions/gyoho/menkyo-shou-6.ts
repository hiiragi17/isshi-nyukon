import type { Question } from "@/types";

/** q818 免許証の書換え・再交付・返納(宅建業法9条・施行規則4条の2〜4条の4)。Issue #1408 */
export const menkyoShou6: Question = {
  id: "q818",
  topicId: "q299",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「レビュー通ってるのならマージして次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q818 参照",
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
  law: "宅建業法9条・施行規則4条の2〜4条の4",
  scenario:
    "宅地建物取引業者の免許証の手続に関して判定せよ。",
  lesson: [
    "記載事項が変わったら、免許証を添えて変更の届出と併せて書換え交付を申請する。亡失・滅失・汚損・破損は遅滞なく再交付を申請する。取消しなどのときは返納する(規則4条の2〜4条の4)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者は、免許の取消しを受けたときは、遅滞なく、その免許を受けた国土交通大臣又は都道府県知事に免許証を返納しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "取消しは免許証の返納事由だから", correct: true },
        { text: "有効期間の満了まで保管してよいから", correct: false },
        { text: "返納は廃業の場合だけだから", correct: false },
      ],
      explanation:
        "免許を取り消されたら、免許証を返します。根拠: 規則4条の4第1項2号",
    },
    {
      segments: [
        "免許証を破損した宅地建物取引業者が再交付を申請する場合、",
        "破損した免許証を添える必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "破損した免許証を添えて申請するから", correct: true },
        { text: "写真を添えれば足りるから", correct: false },
        { text: "理由書だけでよいから", correct: false },
      ],
      explanation:
        "汚した免許証や壊れた免許証は、申請に添えます。根拠: 規則4条の3第2項",
    },
    {
      segments: [
        "宅地建物取引業者は、免許証の記載事項に変更を生じたとき、",
        "変更の届出をすれば、免許証の書換え交付は申請しなくてよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "届出と併せて書換え交付を申請するから", correct: true },
        { text: "書換えは更新の時にまとめてするから", correct: false },
        { text: "書換えは任意だから", correct: false },
      ],
      explanation:
        "変更の届出と一緒に、書換え交付を申請します。根拠: 規則4条の2第1項",
    },
    {
      segments: [
        "宅地建物取引業者は、免許証を亡失したときは、",
        "再交付を申請する必要はなく、写しを事務所に掲げれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "遅滞なく再交付を申請するから", correct: true },
        { text: "次の更新まで待てばよいから", correct: false },
        { text: "届出だけで足りるから", correct: false },
      ],
      explanation:
        "なくしたら、遅滞なく再交付を申請します。根拠: 規則4条の3第1項",
    },
  ],
};
