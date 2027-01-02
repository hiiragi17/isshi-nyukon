import type { Question } from "@/types";

/** q842 宅建業の意味・免許の要否(宅建業法2条1号・2号)。Issue #1516 */
export const menkyoYohi7: Question = {
  id: "q842",
  topicId: "q65",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q842 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "宅建業の意味・免許の要否",
  law: "宅建業法2条1号・2号",
  scenario:
    "宅地建物取引業法の「宅地」「建物」「宅地建物取引業」に関して判定せよ。",
  lesson: [
    "宅地は建物の敷地に供される土地。用途地域内の土地は、道路・公園・河川など公共施設用地以外は宅地になる。売買・交換と、売買・交換・貸借の代理・媒介を業として行うのが宅建業(2条)。",
  ],
  choices: [
    {
      segments: [
        "都市計画法の用途地域内の土地は、現に建物の敷地でなくても、道路、公園、河川その他政令で定める公共施設の用地でなければ、宅地に当たる。",
      ],
      correct: true,
      reasons: [
        { text: "用途地域内の土地は公共施設用地を除き宅地だから", correct: true },
        { text: "現に建物がなければ宅地でないから", correct: false },
        { text: "用途地域内でも農地は必ず除かれるから", correct: false },
      ],
      explanation:
        "用途地域内の土地は、公共施設の用地を除いて宅地です。根拠: 2条1号",
    },
    {
      segments: [
        "都市計画法の用途地域内で、現に道路の用に供されている土地も、",
        "建物の敷地に供せられる土地でなくても、宅地に当たる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "道路の用に供されている土地は除かれるから", correct: true },
        { text: "用途地域内の土地はすべて宅地だから", correct: false },
        { text: "私道に限って宅地に当たるから", correct: false },
      ],
      explanation:
        "道路として使われている土地は、用途地域内でも除かれます。根拠: 2条1号",
    },
    {
      segments: [
        "建物の一部については、",
        "宅地建物取引業法の建物に含まれない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "建物には建物の一部も含まれるから", correct: true },
        { text: "一部の取引は民法だけで扱うから", correct: false },
        { text: "区分登記のない部屋は除かれるから", correct: false },
      ],
      explanation:
        "法律の「建物」には、建物の一部も含まれます。根拠: 2条2号",
    },
    {
      segments: [
        "宅地の交換をする行為を業として行うことは、",
        "宅地建物取引業に当たらない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "交換を業として行えば宅建業に当たるから", correct: true },
        { text: "金銭の授受がなければ当たらないから", correct: false },
        { text: "交換は媒介の場合だけ当たるから", correct: false },
      ],
      explanation:
        "売買だけでなく、交換も宅建業に当たります。根拠: 2条2号",
    },
  ],
};
