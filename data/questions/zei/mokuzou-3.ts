import type { Question } from "@/types";

/** q825 建物(建築基準法施行令43条・45条・66条・77条・79条)。Issue #1408 */
export const mokuzou3: Question = {
  id: "q825",
  topicId: "q56",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「レビュー通ってるのならマージして次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q825 参照",
  },
  lawVersion: {
    revisionId: "325CO0000000338_20251201_507CO0000000377",
    verifiedAgainst: "2025-12-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日が基準日と一致しない法令があるため checked とする。",
  },
  category: "税・その他",
  topic: "建物",
  law: "建築基準法施行令43条・45条・66条・77条・79条",
  scenario:
    "建築物の構造に関して、建築基準法施行令の規定に照らして判定せよ。",
  lesson: [
    "木造で階数2以上の隅柱は通し柱(補強すれば例外)。RC造の柱の主筋は4本以上、帯筋と緊結。かぶり厚さは柱・はりで3cm以上。鉄骨造の柱脚は原則として基礎に緊結する。",
  ],
  choices: [
    {
      segments: [
        "鉄筋コンクリート造の構造耐力上主要な部分である柱の主筋は、帯筋と緊結しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "主筋と帯筋の緊結は定めがあるから", correct: true },
        { text: "緊結は任意だから", correct: false },
        { text: "はりの主筋に限るから", correct: false },
      ],
      explanation:
        "柱の主筋は、帯筋としっかり結びます。根拠: 令77条2号",
    },
    {
      segments: [
        "鉄筋コンクリート造の柱又ははりの鉄筋に対するコンクリートのかぶり厚さは、3センチメートル以上としなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "柱とはりのかぶり厚さは3cm以上だから", correct: true },
        { text: "2cm以上で足りるから", correct: false },
        { text: "6cm以上が必要だから", correct: false },
      ],
      explanation:
        "柱やはりは、かぶり厚さ3cm以上です。根拠: 令79条1項",
    },
    {
      segments: [
        "木造の建築物の引張力を負担する筋かいは、径9ミリメートル以上の鉄筋を使用することができる。",
      ],
      correct: true,
      reasons: [
        { text: "引張り筋かいは鉄筋でもよいから", correct: true },
        { text: "木材に限られるから", correct: false },
        { text: "鉄筋は圧縮筋かいに限るから", correct: false },
      ],
      explanation:
        "引っ張りに働く筋かいは、径9mm以上の鉄筋も使えます。根拠: 令45条1項",
    },
    {
      segments: [
        "木造の建築物の構造耐力上主要な部分である柱の有効細長比は、",
        "200以下としなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "木造の柱の有効細長比は150以下だから", correct: true },
        { text: "100以下が必要だから", correct: false },
        { text: "定めがないから", correct: false },
      ],
      explanation:
        "木造の柱の有効細長比は150以下です。鉄骨造の柱は200以下です。根拠: 令43条6項・65条",
    },
  ],
};
