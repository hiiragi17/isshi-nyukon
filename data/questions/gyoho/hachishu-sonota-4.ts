import type { Question } from "@/types";

/** q590 8種制限(他人物売買の例外・割賦販売の催告・業者間取引)(宅建業法33条の2・40条・42条・78条2項)。Issue #1196 */
export const hachishuSonota4: Question = {
  id: "q590",
  topicId: "q36",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q590 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "8種制限(他人物売買の例外・割賦販売の催告・業者間取引)",
  law: "宅建業法33条の2・40条・42条・78条2項",
  scenario:
    "宅建業者Aが、自ら売主となって宅地の売買契約を締結する場合に関して、次の記述を判定せよ。",
  lesson: [
    "他人物売買。自己の所有に属しない物件を自ら売主として売ることは原則できない(33条の2)。取得する契約(予約を含む。停止条件付きは除く)を締結しているときなどは例外。",
    "相手も業者なら。33条の2と37条の2から43条までは、宅建業者相互間の取引には適用されない(78条2項)。",
  ],
  choices: [
    {
      segments: [
        "宅地の所有者Cと宅地を取得する契約を締結していない場合であっても、買主Bが宅建業者であれば、AはBとその宅地の売買契約を締結することができる。",
      ],
      correct: true,
      reasons: [
        { text: "業者間取引には33条の2が適用されないから", correct: true },
        { text: "Bの承諾があるから", correct: false },
        { text: "他人物売買は誰にでもできるから", correct: false },
      ],
      explanation:
        "その通り(78条2項・33条の2)。",
    },
    {
      segments: [
        "AがCと停止条件付きの取得契約を締結していれば、",
        "Aは、宅建業者でないBとその宅地の売買契約を締結することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "停止条件付きの契約は例外にならないから", correct: true },
        { text: "取得の契約があれば足りるから", correct: false },
        { text: "Cの承諾があればよいから", correct: false },
      ],
      explanation:
        "誤り。効力の発生が条件にかかる契約は除かれます(33条の2第1号)。",
    },
    {
      segments: [
        "宅建業者でないBとの割賦販売で支払がないとき、Aは、30日以上の期間を定めて催告するが、",
        "その催告は口頭ですれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "催告は書面でするから", correct: true },
        { text: "催告は不要だから", correct: false },
        { text: "催告は内容証明郵便に限るから", correct: false },
      ],
      explanation:
        "誤り。30日以上の相当の期間を定め、書面で催告します(42条1項)。",
    },
    {
      segments: [
        "割賦販売の契約で、AがBとの特約により催告期間を20日とした場合でも、",
        "Bが宅建業者でないときは、その特約は有効である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "42条に反する特約は無効だから", correct: true },
        { text: "合意があれば有効だから", correct: false },
        { text: "書面の特約なら有効だから", correct: false },
      ],
      explanation:
        "誤り。42条1項に反する特約は無効です(42条2項)。",
    },
  ],
};
