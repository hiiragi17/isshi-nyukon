import type { Question } from "@/types";

/** q687 地価公示(地価公示法2条・6条)。Issue #1302 */
export const chikaKoji4: Question = {
  id: "q687",
  topicId: "q30",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q687 参照",
  },
  lawVersion: {
    revisionId: "344AC0000000049_20250601_504AC0000000068",
    verifiedAgainst: "2025-06-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-06-01)が基準日と一致しないため checked とする。",
  },
  category: "税・その他",
  topic: "地価公示",
  law: "地価公示法2条・6条",
  scenario:
    "地価公示法に関して判定せよ。",
  lesson: [
    "公示の頻度と価格。土地鑑定委員会が公示区域の標準地を毎年1回判定する。正常な価格は、建物や権利がないものとした価格(2条)。",
    "公示。判定したら、すみやかに官報で公示する。所在・地番、価格と基準日、地積と形状などを示す(6条)。",
  ],
  choices: [
    {
      segments: [
        "土地鑑定委員会は、標準地の単位面積当たりの正常な価格を判定したときは、すみやかに、官報で公示しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "判定後はすみやかに官報で公示するから", correct: true },
        { text: "市町村の掲示板にだけ公示するから", correct: false },
        { text: "公示は任意だから", correct: false },
      ],
      explanation:
        "価格を判定したら、すみやかに官報で公示します。根拠: 6条",
    },
    {
      segments: [
        "土地鑑定委員会は、公示区域内の標準地について、",
        "3年に1回、正常な価格を判定して公示する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "毎年1回判定して公示するから", correct: true },
        { text: "毎月判定するから", correct: false },
        { text: "5年に1回だから", correct: false },
      ],
      explanation:
        "地価公示は、毎年1回です。根拠: 2条1項",
    },
    {
      segments: [
        "標準地の正常な価格は、その土地に建物があるときは、",
        "建物も含めた価格として判定する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "建物などがないものとして判定するから", correct: true },
        { text: "建物の価格だけを判定するから", correct: false },
        { text: "建物がある土地は選定されないから", correct: false },
      ],
      explanation:
        "正常な価格は、建物などがないものとして求めます。根拠: 2条2項",
    },
    {
      segments: [
        "標準地の価格の公示では、価格や価格判定の基準日は公示するが、",
        "標準地の地積及び形状は公示の対象ではない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "地積と形状も公示事項だから", correct: true },
        { text: "所在は公示しないから", correct: false },
        { text: "価格の基準日は公示しないから", correct: false },
      ],
      explanation:
        "地積と形状も、公示される事項です。根拠: 6条3号",
    },
  ],
};
