import type { Question } from "@/types";

/** q410 8種制限(他人物売買・担保特約・割賦)(宅建業法33条の2・40条・42条)。Issue #848 */
export const hachishuSonota3: Question = {
  id: "q410",
  topicId: "q36",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「確認してtrueにして」(別セッションから中継)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q410 参照",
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
    "宅建業者Aが自ら売主となり、宅建業者でない買主Bと宅地の売買をする場合に関する次の記述を判定せよ。",
  lesson: [
    "他人物売買。自己の所有でない宅地は原則として売れないが、取得する契約(予約を含み、条件付きを除く)を締結しているときなどは売れる(33条の2)。",
    "担保責任の特約は、通知期間を引渡しの日から2年以上とする場合を除き、民法566条より買主に不利にできない(40条)。割賦販売の解除は、30日以上の期間を定めた書面の催告が必要(42条)。",
  ],
  choices: [
    {
      segments: [
        "Aは、当該宅地の所有者Cとの間で、停止条件の付かない取得の予約を締結していれば、Bとの間で当該宅地の売買契約を締結することができる。",
      ],
      correct: true,
      reasons: [
        { text: "取得する契約(予約を含む。)があれば、他人物でも売れるから", correct: true },
        { text: "予約の段階では、取得できるとはいえないから", correct: false },
        { text: "所有権の移転登記を受けるまでは、一切売れないから", correct: false },
      ],
      explanation:
        "その通り。条件の付かない予約があれば売れます(33条の2第1号)。",
    },
    {
      segments: [
        "AB間で、契約不適合の通知期間を引渡しの日から1年間とする特約は、",
        "Bが書面で承諾していれば、有効である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "Bに不利な特約は、承諾があっても無効だから", correct: true },
        { text: "書面の承諾があれば、特約は有効だから", correct: false },
        { text: "1年間の通知期間は、もともと有効だから", correct: false },
      ],
      explanation:
        "誤り。買主に不利な特約は無効です。承諾があっても変わりません(40条2項)。",
    },
    {
      segments: [
        "割賦販売で賦払金の支払がない場合、Aは、",
        "20日の期間を定めて書面で催告し、その期間内に支払がなければ、契約を解除することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "催告の期間は30日以上が必要だから", correct: true },
        { text: "催告の期間は7日以上あればよいから", correct: false },
        { text: "催告をしなくても解除できるから", correct: false },
      ],
      explanation:
        "誤り。30日以上の期間を定めて催告します(42条1項)。",
    },
    {
      segments: [
        "AB間で、契約不適合の通知期間を引渡しの日から3年間とする特約は、",
        "民法の原則と異なる特約であるから、無効である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "引渡しの日から2年以上の期間を定める特約は、認められるから", correct: true },
        { text: "民法と違う特約は、すべて無効だから", correct: false },
        { text: "通知期間の特約は、2年ちょうどでなければならないから", correct: false },
      ],
      explanation:
        "誤り。2年以上とする特約は有効です(40条1項)。",
    },
  ],
};
