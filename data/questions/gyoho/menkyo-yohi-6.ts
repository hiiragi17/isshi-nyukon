import type { Question } from "@/types";

/** q790 宅建業の意味・免許の要否(宅建業法2条・3条・77条・78条)。Issue #1408 */
export const menkyoYohi6: Question = {
  id: "q790",
  topicId: "q65",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q790 参照",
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
  law: "宅建業法2条・3条・77条・78条",
  scenario:
    "宅地建物取引業の免許の要否に関して判定せよ。",
  lesson: [
    "宅建業は、宅地・建物の売買や交換、または売買・交換・貸借の代理や媒介を、業として行うもの(2条2号)。自ら貸借することは含まれない。国と地方公共団体には宅建業法を適用しない(78条1項)。",
  ],
  choices: [
    {
      segments: [
        "自己の所有する建物を、不特定多数の者に繰り返し賃貸する行為は、宅地建物取引業に当たらない。",
      ],
      correct: true,
      reasons: [
        { text: "自ら貸借は宅建業の定義に含まれないから", correct: true },
        { text: "繰り返せば貸借も宅建業になるから", correct: false },
        { text: "建物の賃貸は届出で足りるから", correct: false },
      ],
      explanation:
        "自分で貸すだけなら、何回繰り返しても宅建業ではありません。根拠: 2条2号",
    },
    {
      segments: [
        "他人の所有する建物の貸借の媒介を業として行う場合、",
        "宅地建物取引業の免許は必要ない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "貸借の媒介を業として行うのは宅建業だから", correct: true },
        { text: "貸借は宅建業法の対象外だから", correct: false },
        { text: "建物の貸借は届出だけでよいから", correct: false },
      ],
      explanation:
        "貸借の媒介や代理を業として行うには、免許が必要です。根拠: 2条2号・3条1項",
    },
    {
      segments: [
        "国や地方公共団体が、宅地の分譲を業として行う場合、",
        "国土交通大臣又は都道府県知事の免許を受けなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "国と地方公共団体には宅建業法が適用されないから", correct: true },
        { text: "分譲の戸数が少ない場合に限り不要だから", correct: false },
        { text: "地方公共団体は知事への届出が必要だから", correct: false },
      ],
      explanation:
        "国と地方公共団体には、宅建業法を適用しません。根拠: 78条1項",
    },
    {
      segments: [
        "信託業法の免許を受けた信託会社が宅地建物取引業を営もうとする場合、",
        "国土交通大臣の免許を受けなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "免許は不要で、国土交通大臣への届出をすれば足りるから", correct: true },
        { text: "知事の免許を受けなければならないから", correct: false },
        { text: "宅建業を営むこと自体が禁止されているから", correct: false },
      ],
      explanation:
        "信託会社は免許の規定が適用されず、国土交通大臣に届け出ます。政令で定める信託会社は別です。根拠: 77条1項・3項",
    },
  ],
};
