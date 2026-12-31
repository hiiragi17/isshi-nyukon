import type { Question } from "@/types";

/** q569 従業者証明書・名簿・帳簿と案内所の届出(宅地建物取引業法48条・49条・50条)。Issue #1196 */
export const juugyoushaHyoushiki4: Question = {
  id: "q569",
  topicId: "q38",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q569 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "従業者証明書・名簿・帳簿と案内所の届出",
  law: "宅地建物取引業法48条・49条・50条",
  scenario:
    "宅地建物取引業者Aの業務に関して、次の記述を判定せよ。",
  lesson: [
    "従業者と帳簿。従業者は請求があれば従業者証明書を提示する(48条2項)。名簿は事務所ごと(3項)。帳簿も事務所ごとに備え、取引のつど年月日・所在と面積などを記載する(49条)。",
    "案内所の届出。専任の宅建士を置くべき場所は、あらかじめ所在地・業務内容・期間・専任の宅建士の氏名を、免許権者と所在地の知事に届け出る(50条2項)。",
  ],
  choices: [
    {
      segments: [
        "Aは、専任の宅地建物取引士を置くべき案内所を設けるときは、あらかじめ、所在地、業務内容、業務を行う期間及び専任の宅地建物取引士の氏名を、免許権者及び案内所の所在地を管轄する都道府県知事に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "あらかじめの届出が必要だから", correct: true },
        { text: "届出は、業務の終了後でよいから", correct: false },
        { text: "届出は、市町村長にするから", correct: false },
      ],
      explanation:
        "その通り(50条2項)。",
    },
    {
      segments: [
        "Aは、従業者名簿を、",
        "主たる事務所にまとめて備えれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "事務所ごとに備える必要があるから", correct: true },
        { text: "名簿は、備える義務がないから", correct: false },
        { text: "名簿は、免許権者に預けるから", correct: false },
      ],
      explanation:
        "誤り。事務所ごとに備えます(48条3項)。",
    },
    {
      segments: [
        "Aの従業者は、取引の関係者から従業者証明書の提示を求められた場合、",
        "宅地建物取引士証を提示すれば、従業者証明書の提示に代えることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "提示するのは、従業者証明書だから", correct: true },
        { text: "提示の義務は、従業者にはないから", correct: false },
        { text: "宅地建物取引士証は、誰にも提示できないから", correct: false },
      ],
      explanation:
        "誤り。請求があれば従業者証明書を提示しなければなりません(48条2項)。",
    },
    {
      segments: [
        "Aが業務に関する帳簿に取引を記載する場合、",
        "取引の年月日を記載すれば、取引に係る宅地建物の所在及び面積は記載しなくてもよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "所在と面積も記載しなければならないから", correct: true },
        { text: "帳簿には、金額だけを書くから", correct: false },
        { text: "帳簿の記載は、任意だから", correct: false },
      ],
      explanation:
        "誤り。年月日のほか、所在と面積なども記載します(49条)。",
    },
  ],
};
