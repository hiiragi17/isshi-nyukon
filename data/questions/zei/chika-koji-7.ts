import type { Question } from "@/types";

/** q826 地価公示(地価公示法2条・7条・9条)。Issue #1408 */
export const chikaKoji7: Question = {
  id: "q826",
  topicId: "q30",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「レビュー通ってるのならマージして次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q826 参照",
  },
  lawVersion: {
    revisionId: "344AC0000000049_20250601_504AC0000000068",
    verifiedAgainst: "2025-06-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日が基準日と一致しない法令があるため checked とする。",
  },
  category: "税・その他",
  topic: "地価公示",
  law: "地価公示法2条・7条・9条",
  scenario:
    "地価公示法に関して判定せよ。",
  lesson: [
    "土地鑑定委員会が毎年1回、2人以上の不動産鑑定士の鑑定評価を求め、標準地の正常な価格を公示する。土地を収用できる事業を行う者が、公示区域内の土地を事業のために取得するときは、取得価格は公示価格を規準とする(2条・9条)。",
  ],
  choices: [
    {
      segments: [
        "土地鑑定委員会は、毎年1回、2人以上の不動産鑑定士の鑑定評価を求め、標準地の正常な価格を判定して公示する。",
      ],
      correct: true,
      reasons: [
        { text: "公示の手続の定めだから", correct: true },
        { text: "1人の鑑定評価で足りるから", correct: false },
        { text: "2年に1回の公示だから", correct: false },
      ],
      explanation:
        "毎年1回、2人以上の鑑定評価をもとに公示します。根拠: 2条1項",
    },
    {
      segments: [
        "標準地は、",
        "国土利用計画法により指定された規制区域内にも設定される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "公示区域から規制区域は除かれるから", correct: true },
        { text: "規制区域こそ公示の対象だから", correct: false },
        { text: "都市計画区域外には設定できないから", correct: false },
      ],
      explanation:
        "公示区域からは、国土利用計画法の規制区域が除かれます。根拠: 2条1項",
    },
    {
      segments: [
        "標準地の正常な価格とは、土地について",
        "売り急ぎなどの事情があった取引で通常成立する価格をいう。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "自由な取引で通常成立する価格をいうから", correct: true },
        { text: "公的な評価額をいうから", correct: false },
        { text: "過去の取引価格の平均だから", correct: false },
      ],
      explanation:
        "正常な価格は、自由な取引で通常成立する価格です。根拠: 2条2項",
    },
    {
      segments: [
        "土地鑑定委員会が公示した事項のうち、図書の送付を受けた関係市町村の長は、",
        "これを一般の閲覧に供する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "事務所で一般の閲覧に供しなければならないから", correct: true },
        { text: "閲覧は請求した者に限るから", correct: false },
        { text: "閲覧は都道府県の役割だから", correct: false },
      ],
      explanation:
        "市町村長は、送られた図書を事務所で公開します。根拠: 7条2項",
    },
  ],
};
