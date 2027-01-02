import type { Question } from "@/types";

/** q786 譲渡所得の特例(租税特別措置法31条の3・35条)。Issue #1408 */
export const joutoShotoku6: Question = {
  id: "q786",
  topicId: "q52",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「業法と税を優先して作る」(2027-01-01)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q786 参照",
  },
  lawVersion: {
    revisionId: "332AC0000000026_20260401_508AC0000000012",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "譲渡所得の特例",
  law: "租税特別措置法31条の3・35条",
  scenario:
    "個人が居住用財産を譲渡した場合の所得税に関して判定せよ。",
  lesson: [
    "所有期間は譲渡した年の1月1日で判定し、5年超なら長期、5年以下なら短期。居住用の3,000万円特別控除は所有期間を問わない。10年超の居住用財産は、6,000万円以下の部分の税率が10%になる。",
  ],
  choices: [
    {
      segments: [
        "居住用財産の3,000万円特別控除は、所有期間が5年以下の居住用財産の譲渡でも、適用を受けることができる。",
      ],
      correct: true,
      reasons: [
        { text: "3,000万円控除は所有期間を問わないから", correct: true },
        { text: "所有期間が10年超に限られるから", correct: false },
        { text: "長期譲渡所得に限られるから", correct: false },
      ],
      explanation:
        "3,000万円控除は、短期の譲渡でも使えます。根拠: 35条1項",
    },
    {
      segments: [
        "居住用財産の3,000万円特別控除は、配偶者に譲渡した場合でも、",
        "他の要件を満たせば、適用を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "配偶者への譲渡は対象外だから", correct: true },
        { text: "配偶者への譲渡は控除額が半分になるから", correct: false },
        { text: "贈与でなければ対象になるから", correct: false },
      ],
      explanation:
        "配偶者など特別の関係がある者への譲渡は、対象外です。根拠: 35条2項1号",
    },
    {
      segments: [
        "居住用財産の軽減税率の特例は、譲渡した年の1月1日における所有期間が、",
        "5年を超えていれば、適用を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "軽減税率は所有期間10年超が要件だから", correct: true },
        { text: "3年を超えていればよいから", correct: false },
        { text: "期間の要件がないから", correct: false },
      ],
      explanation:
        "軽減税率は、所有期間が10年超の場合です。根拠: 31条の3第1項",
    },
    {
      segments: [
        "軽減税率の特例の適用を受ける場合の所得税の税率は、課税長期譲渡所得金額のうち6,000万円以下の部分について、",
        "15パーセントである。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "6,000万円以下の部分は10パーセントだから", correct: true },
        { text: "5パーセントだから", correct: false },
        { text: "30パーセントだから", correct: false },
      ],
      explanation:
        "6,000万円以下の部分の税率は、10%です。根拠: 31条の3第1項1号",
    },
  ],
};
