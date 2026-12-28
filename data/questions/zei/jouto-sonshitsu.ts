import type { Question } from "@/types";

/** q302 居住用財産の買換え等の譲渡損失の損益通算と繰越控除(○1つ) */
export const joutoSonshitsu: Question = {
  id: "q302",
  topicId: "q52",
  addedAt: "2026-12-27",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #917)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「いっしそのように続けて」(別セッションのカードで許可された「#920 を確認して true にし、レビューが通ったらマージ」)で verified: true にした。人は原文を確認していない。記録は docs/verification/zei-verification.md の q302",
  },
  lawVersion: {
    revisionId: "332AC0000000026_20260401_508AC0000000012",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "税・その他",
  topic: "譲渡所得の特例",
  law: "租税特別措置法41条の5",
  scenario: "居住用財産を買い換えた場合の譲渡損失の損益通算と繰越控除の特例(租税特別措置法41条の5)について、次の記述を判定せよ。",
  lesson: [
    "譲渡した年の1月1日で所有期間が5年を超える居住用財産が対象。",
    "買換資産を取得し、取得した年の末に住宅ローンがあり、定められた期限までに住むことが要る。",
    "控除しきれない損失は、翌年以後3年内に繰り越せる(その年の末に住宅ローンがあること。合計所得金額が3,000万円を超える年は控除できない)。",
    "原則として、確定申告書への記載と書類の添付が要る。",
  ],
  choices: [
    {
      segments: [
        "この特例の対象となる譲渡する家屋や土地は、",
        "譲渡した年の1月1日における所有期間が5年を超えるものでなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "譲渡した年の1月1日で、所有期間が5年超であることが要件だから",
          correct: true,
        },
        {
          text: "所有期間は問われないから",
          correct: false,
        },
        {
          text: "譲渡した日の時点で10年超であることが要件だから",
          correct: false,
        },
      ],
      explanation:
        "その通り(41条の5第7項1号)。",
    },
    {
      segments: [
        "この特例の適用を受けるには、買換資産を取得した年の12月31日において、",
        "買換資産に係る住宅借入金等がなくてもよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "取得した年の末に、住宅借入金等の金額があることが要件だから",
          correct: true,
        },
        {
          text: "自己資金で買い換えた場合も、対象になるから",
          correct: false,
        },
        {
          text: "住宅借入金等の要件は、繰越控除をしない場合にもないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。住宅借入金等があることが必要です(41条の5第7項1号)。",
    },
    {
      segments: [
        "この特例による通算後譲渡損失の金額の繰越控除は、",
        "譲渡した年の翌年以後5年内の各年分において適用できる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "繰越控除の対象は、前年以前3年内に生じた損失だから",
          correct: true,
        },
        {
          text: "繰越控除は、翌年以後5年内に適用できるから",
          correct: false,
        },
        {
          text: "譲渡損失は、翌年以後に繰り越せないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。繰り越せるのは3年内です(41条の5第4項)。",
    },
    {
      segments: [
        "この特例の損益通算は、確定申告書に適用を受ける旨の記載や必要な書類の添付がなくても、",
        "特別の事情の有無にかかわらず、当然に適用される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "適用には、原則として確定申告書への記載と書類の添付が必要だから",
          correct: true,
        },
        {
          text: "要件を満たせば、申告をしなくても自動で適用されるから",
          correct: false,
        },
        {
          text: "適用を受けるには、税務署長の事前の承認だけが必要だから",
          correct: false,
        },
      ],
      explanation:
        "誤り。原則として記載と添付が必要です(41条の5第2項・第3項)。",
    },
  ],
};
