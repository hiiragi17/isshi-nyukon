import type { Question } from "@/types";

/** q630 従業者名簿の記載事項・標識の様式(宅建業法48条・50条)。Issue #1302 */
export const juugyoushaMeibo4: Question = {
  id: "q630",
  topicId: "q75",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q630 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "従業者名簿の記載事項・標識の様式",
  law: "宅建業法48条・50条",
  scenario:
    "宅地建物取引業者Aの事務所と従業者に関して、次の記述を判定せよ。",
  lesson: [
    "証明書と名簿。業者は、従業者に従業者証明書を携帯させなければ業務に従事させてはならない。従業者は取引の関係者の請求があれば提示する(48条1項・2項)。",
    "閲覧と標識。従業者名簿は事務所ごとに備え、取引の関係者の請求があれば閲覧に供する(48条3項・4項)。事務所等には公衆の見やすい場所に標識を掲げる(50条1項)。",
  ],
  choices: [
    {
      segments: [
        "Aは、事務所ごとに従業者名簿を備え、従業者の氏名と従業者証明書の番号を記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "事務所ごとに備える義務だから", correct: true },
        { text: "主たる事務所に一括すれば足りるから", correct: false },
        { text: "宅建士の氏名だけを記載すればよいから", correct: false },
      ],
      explanation:
        "名簿は事務所ごとに備えます。氏名と証明書の番号は必ず書きます。根拠: 48条3項",
    },
    {
      segments: [
        "Aは、従業者に従業者証明書を携帯させなければ、その者を業務に従事させてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "携帯させることが業務の条件だから", correct: true },
        { text: "事務所内では携帯が不要だから", correct: false },
        { text: "宅建士証があれば携帯は不要だから", correct: false },
      ],
      explanation:
        "証明書を持たせないと、業務をさせられません。根拠: 48条1項",
    },
    {
      segments: [
        "Aは、取引の関係者から請求があったときは、従業者名簿をその者の閲覧に供しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "関係者の請求があれば閲覧させる義務があるから", correct: true },
        { text: "名簿は内部資料で見せないから", correct: false },
        { text: "免許権者の請求に限られるから", correct: false },
      ],
      explanation:
        "取引の関係者が求めれば、名簿を見せます。根拠: 48条4項",
    },
    {
      segments: [
        "Aの従業者は、取引の関係者から従業者証明書の提示を求められても、",
        "宅地建物取引士でなければ、提示する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "従業者は全員が提示義務を負うから", correct: true },
        { text: "提示の義務があるのは専任の宅建士だけだから", correct: false },
        { text: "提示は行政庁の求めに限られるから", correct: false },
      ],
      explanation:
        "提示義務は、宅建士かどうかに関係なく、従業者にあります。根拠: 48条2項",
    },
  ],
};
