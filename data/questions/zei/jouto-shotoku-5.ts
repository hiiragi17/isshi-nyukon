import type { Question } from "@/types";

/** q727 譲渡所得の特例(租税特別措置法31条・31条の3・32条・35条)。Issue #1302 */
export const joutoShotoku5: Question = {
  id: "q727",
  topicId: "q52",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q727 参照",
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
  law: "租税特別措置法31条・31条の3・32条・35条",
  scenario:
    "土地建物の譲渡所得に関して判定せよ。",
  lesson: [
    "譲渡した年の1月1日の所有期間が5年超なら長期、5年以下なら短期(31条・32条)。",
    "軽減税率は10年超の居住用財産。課税長期譲渡所得6000万円以下の部分が10%(31条の3)。",
  ],
  choices: [
    {
      segments: [
        "土地や建物の譲渡所得が長期譲渡所得となるのは、譲渡した年の1月1日における所有期間が5年を超えるものを譲渡した場合である。",
      ],
      correct: true,
      reasons: [
        { text: "1月1日で5年を超えるかで判定するから", correct: true },
        { text: "譲渡した日で5年を超えるかで判定するから", correct: false },
        { text: "所有期間が10年を超える必要があるから", correct: false },
      ],
      explanation:
        "譲渡した年の1月1日で判定します。根拠: 31条1項",
    },
    {
      segments: [
        "居住用財産の軽減税率の特例の適用を受ける場合、課税長期譲渡所得金額が6000万円以下の部分の所得税の税率は、100分の10である。",
      ],
      correct: true,
      reasons: [
        { text: "6000万円以下は10%だから", correct: true },
        { text: "6000万円以下は15%だから", correct: false },
        { text: "6000万円以下は非課税だから", correct: false },
      ],
      explanation:
        "6000万円以下の部分は10%です。根拠: 31条の3第1項",
    },
    {
      segments: [
        "居住用家屋が自分の居住の用に供されなくなった場合の譲渡は、居住の用に供されなくなった日から3年を経過する日の属する年の12月31日までに行えば、3000万円特別控除の対象となる場合に当たる。",
      ],
      correct: true,
      reasons: [
        { text: "3年目の年末までの譲渡が対象だから", correct: true },
        { text: "住まなくなった後の譲渡は対象外だから", correct: false },
        { text: "1年以内の譲渡だけが対象だから", correct: false },
      ],
      explanation:
        "住まなくなった日から3年を経過する年の12月31日までです。根拠: 35条2項2号",
    },
    {
      segments: [
        "居住用財産を配偶者に譲渡した場合でも、",
        "3000万円特別控除の適用を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "配偶者への譲渡は対象外だから", correct: true },
        { text: "相手が誰でも適用されるから", correct: false },
        { text: "配偶者なら半額が控除されるから", correct: false },
      ],
      explanation:
        "配偶者など特別な関係の人への譲渡は除かれます。根拠: 35条2項1号",
    },
  ],
};
