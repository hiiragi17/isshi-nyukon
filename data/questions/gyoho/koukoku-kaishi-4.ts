import type { Question } from "@/types";

/** q692 広告開始時期の制限・取引態様の明示(宅建業法33条・36条・78条2項)。Issue #1302 */
export const koukokuKaishi4: Question = {
  id: "q692",
  topicId: "q73",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q692 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "広告開始時期の制限・取引態様の明示",
  law: "宅建業法33条・36条・78条2項",
  scenario:
    "宅建業者Aの広告と契約締結の時期に関して判定せよ。",
  lesson: [
    "広告の開始時期の制限(33条)は、工事に必要な開発許可や建築確認などの処分があった後でなければ広告できない、というもの。",
    "33条は、業者間の取引でも適用される。適用が除かれるのは33条の2と37条の2〜43条だけ(78条2項)。",
  ],
  choices: [
    {
      segments: [
        "Aは、相手方が宅建業者であっても、建築確認を受ける前の未完成の建物の売買の広告をしてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "広告の開始時期の制限は業者間の取引にも適用されるから", correct: true },
        { text: "業者どうしの取引には適用されないから", correct: false },
        { text: "業者には33条の制限がないから", correct: false },
      ],
      explanation:
        "広告の開始時期の制限は、相手が業者でも守ります。根拠: 33条・78条2項",
    },
    {
      segments: [
        "Aは、相手方が宅建業者であれば、建築確認を受ける前の未完成の建物の売買契約を、",
        "締結することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "36条の締結時期の制限は業者間でも適用されるから", correct: true },
        { text: "業者どうしなら締結できるから", correct: false },
        { text: "手付金を受けなければ締結できるから", correct: false },
      ],
      explanation:
        "締結時期の制限は、業者間でも適用されます。根拠: 36条・78条2項",
    },
    {
      segments: [
        "Aは、建築確認を受ける前の未完成の建物について、",
        "「建築確認を受けてから契約する」と表示すれば、売買の広告をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "確認の処分がある前は広告そのものができないから", correct: true },
        { text: "契約しないと表示すれば広告できるから", correct: false },
        { text: "価格を表示しなければ広告できるから", correct: false },
      ],
      explanation:
        "確認前は、表示の工夫をしても広告できません。根拠: 33条",
    },
    {
      segments: [
        "Aは、建物の交換の媒介をする場合、建築確認を受ける前の未完成の建物であっても、",
        "契約の締結の媒介をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "36条は交換の媒介も禁止しているから", correct: true },
        { text: "交換には36条の制限がないから", correct: false },
        { text: "交換の媒介は広告しなければできるから", correct: false },
      ],
      explanation:
        "締結時期の制限は、交換の媒介にもかかります。根拠: 36条",
    },
  ],
};
