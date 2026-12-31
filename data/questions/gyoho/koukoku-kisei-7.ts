import type { Question } from "@/types";

/** q694 広告規制(宅建業法32条・78条・81条)。Issue #1302 */
export const koukokuKisei7: Question = {
  id: "q694",
  topicId: "q6",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q694 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "広告規制",
  law: "宅建業法32条・78条・81条",
  scenario:
    "宅建業者の広告規制に関して判定せよ。",
  lesson: [
    "誇大広告の禁止(32条)の対象は、所在・規模・形質・利用の制限・環境・交通の利便・対価の額や支払方法・金銭貸借のあっせん。",
    "32条に違反した者は、6月以下の拘禁刑か100万円以下の罰金、またはその両方(81条1号)。",
  ],
  choices: [
    {
      segments: [
        "宅建業者は、相手方が宅建業者である場合の広告についても、誇大広告の禁止の適用を受ける。",
      ],
      correct: true,
      reasons: [
        { text: "業者間の取引でも誇大広告の禁止は適用されるから", correct: true },
        { text: "業者どうしには適用されないから", correct: false },
        { text: "広告の相手が業者なら著しい相違も許されるから", correct: false },
      ],
      explanation:
        "誇大広告の禁止は、相手が業者でも適用されます。根拠: 32条・78条2項",
    },
    {
      segments: [
        "宅地の形質について著しく事実に相違する表示をしても、",
        "所在を正しく表示していれば、誇大広告の禁止に違反しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "形質も32条の表示の対象だから", correct: true },
        { text: "形質は32条の対象外だから", correct: false },
        { text: "損害が出なければ違反でないから", correct: false },
      ],
      explanation:
        "形質の著しい相違も、誇大広告の禁止に違反します。根拠: 32条",
    },
    {
      segments: [
        "代金の支払方法について実際より著しく有利と誤認させる表示は、",
        "代金の額そのものが正しければ、誇大広告の禁止に違反しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "対価の支払方法も32条の表示の対象だから", correct: true },
        { text: "支払方法は32条の対象外だから", correct: false },
        { text: "額が正しければ方法の表示は自由だから", correct: false },
      ],
      explanation:
        "代金の支払方法の誤認表示も禁止です。根拠: 32条",
    },
    {
      segments: [
        "誇大広告の禁止に違反した者に対する罰則は、",
        "免許の停止などの監督処分だけで、刑事罰はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "拘禁刑や罰金の刑事罰も定められているから", correct: true },
        { text: "過料だけだから", correct: false },
        { text: "業務停止のみで刑罰はないから", correct: false },
      ],
      explanation:
        "違反には、6月以下の拘禁刑や100万円以下の罰金があります。根拠: 81条1号",
    },
  ],
};
