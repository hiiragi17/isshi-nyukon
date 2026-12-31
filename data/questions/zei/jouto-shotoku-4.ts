import type { Question } from "@/types";

/** q686 譲渡所得の特例(租税特別措置法31条の3・32条・35条)。Issue #1302 */
export const joutoShotoku4: Question = {
  id: "q686",
  topicId: "q52",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q686 参照",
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
  law: "租税特別措置法31条の3・32条・35条",
  scenario:
    "個人の不動産の譲渡所得の特例に関して判定せよ。",
  lesson: [
    "区分。譲渡の年の1月1日で所有期間5年以下なら短期(32条1項)。10年超の居住用財産は軽減税率の特例の対象(31条の3)。",
    "制限。配偶者など特別の関係者への譲渡には軽減税率を使えない。3,000万円控除は前年・前々年に適用済みなら使えない(31条の3・35条2項)。",
  ],
  choices: [
    {
      segments: [
        "土地や建物の譲渡で、譲渡した年の1月1日における所有期間が5年以下のものの譲渡所得は、短期譲渡所得として分離して課税される。",
      ],
      correct: true,
      reasons: [
        { text: "所有期間5年以下は短期だから", correct: true },
        { text: "10年以下が短期だから", correct: false },
        { text: "譲渡の日で判定するから", correct: false },
      ],
      explanation:
        "1月1日で5年以下なら、短期譲渡所得です。根拠: 32条1項",
    },
    {
      segments: [
        "居住用財産の3,000万円特別控除は、前年又は前々年に既にこの特例の適用を受けている場合は、適用を受けることができない。",
      ],
      correct: true,
      reasons: [
        { text: "前年・前々年に適用済みなら使えないから", correct: true },
        { text: "毎年何度でも使えるから", correct: false },
        { text: "一生に一度しか使えないから", correct: false },
      ],
      explanation:
        "前年か前々年に使っていると、今回は使えません。根拠: 35条2項",
    },
    {
      segments: [
        "居住用財産を配偶者に譲渡した場合には、軽減税率の特例の適用を受けることができない。",
      ],
      correct: true,
      reasons: [
        { text: "特別の関係がある者への譲渡は除かれるから", correct: true },
        { text: "配偶者への譲渡は税率がさらに下がるから", correct: false },
        { text: "配偶者への譲渡は非課税だから", correct: false },
      ],
      explanation:
        "配偶者など特別な関係の人への譲渡には使えません。根拠: 31条の3第1項",
    },
    {
      segments: [
        "居住用財産の軽減税率の特例は、譲渡した年の1月1日における所有期間が、",
        "5年を超えるものであれば適用を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "10年超であることが必要だから", correct: true },
        { text: "3年超で足りるから", correct: false },
        { text: "所有期間の要件はないから", correct: false },
      ],
      explanation:
        "軽減税率の特例は、1月1日で10年超が条件です。根拠: 31条の3第1項",
    },
  ],
};
