import type { Question } from "@/types";

/** q701 免許証の書換え・再交付・返納(宅建業法9条、施行規則4条の2・4条の4)。Issue #1302 */
export const menkyoShou5: Question = {
  id: "q701",
  topicId: "q299",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q701 参照",
  },
  lawVersion: {
    revisionId: "332M50004000012_20260401_507M60000802002",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は宅地建物取引業法施行規則の版。宅地建物取引業法の版は 327AC1000000176_20260401_507AC0000000068。",
  },
  category: "宅建業法",
  topic: "免許証の書換え・再交付・返納",
  law: "宅建業法9条、施行規則4条の2・4条の4",
  scenario:
    "宅建業者の免許証の書換えと返納に関して判定せよ。",
  lesson: [
    "商号や役員などの変更があれば、30日以内に届け出る(9条1項)。免許証の記載事項なら、書換え交付の申請も併せてする(規則4条の2)。",
    "返納するのは、免許換えなどで失効したとき、取り消されたとき、なくした免許証が見つかったとき(規則4条の4第1項)。",
  ],
  choices: [
    {
      segments: [
        "宅建業者は、免許換えにより従前の免許が効力を失ったときは、遅滞なく、免許証を返納しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "免許換えで失効した場合は返納事由だから", correct: true },
        { text: "失効した免許証は業者が保管するから", correct: false },
        { text: "次の更新まで手元に置くから", correct: false },
      ],
      explanation:
        "免許換えで効力を失えば、免許証を返します。根拠: 規則4条の4第1項1号",
    },
    {
      segments: [
        "宅建業者は、亡失した免許証を発見したときは、遅滞なく、その免許証を返納しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "発見した免許証は返納事由だから", correct: true },
        { text: "再交付を受けていれば返納は不要だから", correct: false },
        { text: "自分で破棄すれば足りるから", correct: false },
      ],
      explanation:
        "見つかった免許証は、返納します。根拠: 規則4条の4第1項3号",
    },
    {
      segments: [
        "宅建業者は、商号に変更があったときは、",
        "60日以内に変更の届出をすれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "変更の届出は30日以内だから", correct: true },
        { text: "2週間以内だから", correct: false },
        { text: "変更の届出は不要だから", correct: false },
      ],
      explanation:
        "商号の変更は、30日以内に届け出ます。根拠: 9条1項",
    },
    {
      segments: [
        "国土交通大臣の免許を受けた業者が免許を取り消されたときは、遅滞なく、国土交通大臣に免許証を返納しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "免許を受けた国土交通大臣に返納するから", correct: true },
        { text: "事務所の所在地の知事に返すから", correct: false },
        { text: "返納先は自由に選べるから", correct: false },
      ],
      explanation:
        "返納先は、免許を受けた大臣または知事です。根拠: 規則4条の4第1項2号",
    },
  ],
};
