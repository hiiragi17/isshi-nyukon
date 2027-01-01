import type { Question } from "@/types";

/** q753 8種制限(他人物売買・担保特約・割賦)(宅建業法33条の2・40条・42条)。Issue #1408 */
export const hachishuSonota6: Question = {
  id: "q753",
  topicId: "q36",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「問題の続きも進めて」(2027-01-01。別のセッションに書かれ、このセッションに伝えられた指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q753 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "8種制限(他人物売買・担保特約・割賦)",
  law: "宅建業法33条の2・40条・42条",
  scenario:
    "宅地建物取引業者Aが、自ら売主として、宅建業者でないBと建物の売買契約を結ぶ場合に関して判定せよ。",
  lesson: [
    "他人の所有する物件の売買は原則禁止(予約を含む。33条の2)。担保責任の特約の制限(40条)と、割賦販売の解除などの制限(42条)がある。",
  ],
  choices: [
    {
      segments: [
        "Aは、自己の所有に属しない建物について、Bと自ら売主となる売買の予約を締結することも、原則としてできない。",
      ],
      correct: true,
      reasons: [
        { text: "禁止される売買契約には予約も含まれるから", correct: true },
        { text: "予約ならば制限を受けないから", correct: false },
        { text: "手付を受け取らない予約は自由だから", correct: false },
      ],
      explanation:
        "他人物の売買の禁止には、予約も含まれます。根拠: 33条の2柱書",
    },
    {
      segments: [
        "建物が他人の所有でも、Aがその建物を取得できることが明らかな場合として国土交通省令・内閣府令で定めるときは、Aは、Bと売買契約を締結することができる。",
      ],
      correct: true,
      reasons: [
        { text: "取得できることが明らかな場合は例外だから", correct: true },
        { text: "他人物の売買には例外が一切ないから", correct: false },
        { text: "Bが承諾すれば常に締結できるから", correct: false },
      ],
      explanation:
        "取得できることが明らかな省令の場合は、例外です。根拠: 33条の2第1号",
    },
    {
      segments: [
        "割賦販売の契約で、賦払金の支払の遅滞を理由とする解除について、宅建業法42条1項の制限に反する特約をした場合、その特約は無効となる。",
      ],
      correct: true,
      reasons: [
        { text: "42条1項に反する特約は無効だから", correct: true },
        { text: "Bが合意すれば有効になるから", correct: false },
        { text: "契約全体が無効になるから", correct: false },
      ],
      explanation:
        "42条1項に反する特約は、無効です。根拠: 42条2項",
    },
    {
      segments: [
        "Bの賦払金の支払がない場合、Aは、30日以上の期間を定めて書面で催告すれば、",
        "その期間の経過を待たずに、支払時期の到来していない賦払金の支払を請求できる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "期間内に支払がないときに限り請求できるから", correct: true },
        { text: "催告をすれば直ちに請求できるから", correct: false },
        { text: "催告がなくても当然に請求できるから", correct: false },
      ],
      explanation:
        "催告の期間内に支払がないときに限り、残りの支払を請求できます。根拠: 42条1項",
    },
  ],
};
