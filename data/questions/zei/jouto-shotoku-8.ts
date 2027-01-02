import type { Question } from "@/types";

/** q869 譲渡所得の特例(租税特別措置法31条・31条の3・31条の4・32条)。Issue #1516 */
export const joutoShotoku8: Question = {
  id: "q869",
  topicId: "q52",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の２０問を作って」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q869 参照",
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
  law: "租税特別措置法31条・31条の3・31条の4・32条",
  scenario:
    "個人が土地や建物を譲渡した場合の所得税に関して判定せよ。",
  lesson: [
    "譲渡した年の1月1日で所有期間5年超は長期(15%)、5年以下は短期(30%)。10年超の居住用は6,000万円以下の部分が10%。昭和27年末以前から所有の資産の取得費は収入の5%にできる。",
  ],
  choices: [
    {
      segments: [
        "譲渡した年の1月1日において所有期間が5年以下の土地を譲渡した場合の短期譲渡所得には、原則として、100分の30の税率で所得税が課される。",
      ],
      correct: true,
      reasons: [
        { text: "短期譲渡は100分の30だから", correct: true },
        { text: "短期譲渡は100分の15だから", correct: false },
        { text: "短期譲渡は総合課税だから", correct: false },
      ],
      explanation:
        "所有5年以下は短期で、所得税は30%です。根拠: 32条1項",
    },
    {
      segments: [
        "長期譲渡所得となるかどうかの所有期間は、",
        "譲渡した日において5年を超えるかどうかで判定する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "判定の基準日は譲渡の年の1月1日だから", correct: true },
        { text: "基準日は取得の年の12月31日だから", correct: false },
        { text: "基準日は譲渡の翌年の1月1日だから", correct: false },
      ],
      explanation:
        "所有期間は、譲渡した年の1月1日で判定します。根拠: 31条1項",
    },
    {
      segments: [
        "所有期間が10年を超える居住用財産の軽減税率の特例では、課税長期譲渡所得金額が6,000万円以下の部分の所得税の税率は、",
        "100分の15である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "6,000万円以下の部分は100分の10だから", correct: true },
        { text: "6,000万円以下は100分の5だから", correct: false },
        { text: "6,000万円以下は100分の20だから", correct: false },
      ],
      explanation:
        "6,000万円以下の部分は10%に軽減されます。根拠: 31条の3第1項",
    },
    {
      segments: [
        "昭和27年12月31日以前から引き続き所有していた土地を譲渡した場合の取得費は、原則として、",
        "収入金額の100分の10に相当する金額とする。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "概算取得費は収入金額の100分の5だから", correct: true },
        { text: "収入金額の100分の20だから", correct: false },
        { text: "収入金額の100分の1だから", correct: false },
      ],
      explanation:
        "原則として収入金額の5%です。実額が上回ると証明できればその額です。根拠: 31条の4第1項",
    },
  ],
};
