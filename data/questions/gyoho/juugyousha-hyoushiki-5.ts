import type { Question } from "@/types";

/** q631 従業者証明書・名簿・帳簿・標識(宅建業法49条・50条)。Issue #1302 */
export const juugyoushaHyoushiki5: Question = {
  id: "q631",
  topicId: "q38",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q631 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "従業者証明書・名簿・帳簿・標識",
  law: "宅建業法49条・50条",
  scenario:
    "宅地建物取引業者Aの帳簿と標識に関して、次の記述を判定せよ。",
  lesson: [
    "帳簿。業者は事務所ごとに業務の帳簿を備え、取引のあったつど、年月日、宅地建物の所在と面積などを記載する(49条)。",
    "標識と届出。事務所等とその他の省令で定める場所には標識を掲げる。専任の宅建士を置くべき場所は、あらかじめ届け出る(50条1項・2項)。",
  ],
  choices: [
    {
      segments: [
        "Aは、宅地建物取引業に関し取引のあったつど、帳簿にその取引の年月日や宅地建物の所在及び面積などを記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "取引のつど記載する義務だから", correct: true },
        { text: "年に一度まとめて記載すれば足りるから", correct: false },
        { text: "所在と面積は記載不要だから", correct: false },
      ],
      explanation:
        "帳簿は、取引があるたびに書きます。根拠: 49条",
    },
    {
      segments: [
        "Aは、事務所ごとに業務に関する帳簿を備えなければならないが、",
        "複数の事務所があるときは、主たる事務所にまとめて備えれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "帳簿は事務所ごとに備えるから", correct: true },
        { text: "支店は帳簿が不要だから", correct: false },
        { text: "まとめて備える場合は届出で足りるから", correct: false },
      ],
      explanation:
        "帳簿は事務所ごとです。まとめることはできません。根拠: 49条",
    },
    {
      segments: [
        "Aは、事務所には標識を掲げる必要があるが、",
        "事務所等以外の国土交通省令で定める業務を行う場所には、標識を掲げる必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "省令で定める場所にも掲げる必要があるから", correct: true },
        { text: "案内所は免除されるから", correct: false },
        { text: "標識は免許証の写しで足りるから", correct: false },
      ],
      explanation:
        "標識は、事務所以外の省令で定める場所にも掲げます。根拠: 50条1項",
    },
    {
      segments: [
        "Aは、専任の宅地建物取引士を置くべき案内所を設ける場合、",
        "業務を開始した後、遅滞なく、その案内所の所在地などを届け出れば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "あらかじめ届け出る必要があるから", correct: true },
        { text: "届出は不要だから", correct: false },
        { text: "完了後の事後届出で足りるから", correct: false },
      ],
      explanation:
        "案内所の届出は、事前(あらかじめ)です。根拠: 50条2項",
    },
  ],
};
