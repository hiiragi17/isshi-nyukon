import type { Question } from "@/types";

/** q728 住宅金融支援機構(独立行政法人住宅金融支援機構法13条)。Issue #1302 */
export const kikou5: Question = {
  id: "q728",
  topicId: "q54",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q728 参照",
  },
  lawVersion: {
    revisionId: "417AC0000000082_20260401_507AC0000000047",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "住宅金融支援機構",
  law: "独立行政法人住宅金融支援機構法13条",
  scenario:
    "独立行政法人住宅金融支援機構の業務に関して判定せよ。",
  lesson: [
    "中心は、民間の住宅ローン債権を買い取る業務など(13条1項1号・2号)。",
    "災害復興などの分野では、機構が直接貸し付ける(13条1項5号から)。",
  ],
  choices: [
    {
      segments: [
        "機構は、住宅の建設等をしようとする者に対し、資金の調達や良質な住宅の設計に関する情報の提供、相談などの援助を行う。",
      ],
      correct: true,
      reasons: [
        { text: "情報提供や相談も業務だから", correct: true },
        { text: "機構は資金の貸付けしかしないから", correct: false },
        { text: "相談は民間だけの業務だから", correct: false },
      ],
      explanation:
        "情報の提供や相談も機構の業務です。根拠: 13条1項4号",
    },
    {
      segments: [
        "機構は、災害復興建築物の建設に必要な資金については、",
        "民間金融機関の債権を買い取るだけで、直接の貸付けは行わない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "災害復興の資金は直接貸し付けるから", correct: true },
        { text: "機構は直接の貸付けを一切しないから", correct: false },
        { text: "国だけが直接貸し付けるから", correct: false },
      ],
      explanation:
        "災害復興建築物の建設などは、機構が直接貸し付けます。根拠: 13条1項5号",
    },
    {
      segments: [
        "住宅融資保険法による保険は、",
        "機構の業務に含まれない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "住宅融資保険は機構の業務だから", correct: true },
        { text: "保険は民間だけが行うから", correct: false },
        { text: "保険は国土交通省が行うから", correct: false },
      ],
      explanation:
        "住宅融資保険法による保険は、機構の業務です。根拠: 13条1項3号",
    },
    {
      segments: [
        "勤労者財産形成促進法の規定による貸付けは、",
        "機構の業務に含まれない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "財形の貸付けも機構の業務だから", correct: true },
        { text: "財形の貸付けは銀行だけが行うから", correct: false },
        { text: "財形の貸付けは廃止されたから", correct: false },
      ],
      explanation:
        "勤労者財産形成促進法の貸付けも、機構の業務です。根拠: 13条2項9号",
    },
  ],
};
