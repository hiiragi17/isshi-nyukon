import type { Question } from "@/types";

/** q726 印紙税(印紙税法3条・5条・8条・20条)。Issue #1302 */
export const inshizei5: Question = {
  id: "q726",
  topicId: "q29",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q726 参照",
  },
  lawVersion: {
    revisionId: "342AC0000000023_20260401_507AC0000000052",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "印紙税",
  law: "印紙税法3条・5条・8条・20条",
  scenario:
    "印紙税に関して判定せよ。",
  lesson: [
    "課税文書を2人以上で共同して作ると、連帯して納める(3条2項)。",
    "納めなかったときの過怠税は、原則として税額の3倍(20条1項)。消印がないときは額面と同じ額(20条3項)。",
  ],
  choices: [
    {
      segments: [
        "一の課税文書を2人以上の者が共同して作成した場合、その者は連帯して印紙税を納める義務がある。",
      ],
      correct: true,
      reasons: [
        { text: "共同の作成者は連帯して納めるから", correct: true },
        { text: "代表者1人だけが納めるから", correct: false },
        { text: "それぞれが半分ずつ納めればよいから", correct: false },
      ],
      explanation:
        "共同作成者は連帯して納税義務を負います。根拠: 3条2項",
    },
    {
      segments: [
        "国や地方公共団体が単独で作成した文書にも、",
        "課税文書に当たる限り、印紙税が課される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "国などが作成した文書は非課税だから", correct: true },
        { text: "作成者が誰でも課税されるから", correct: false },
        { text: "国は半額で課税されるから", correct: false },
      ],
      explanation:
        "国や地方公共団体が作成した文書は非課税です。根拠: 5条2号",
    },
    {
      segments: [
        "課税文書に印紙をはり付けたが消印をしなかった場合は、",
        "消されていない印紙の額面金額の3倍の過怠税が徴収される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "過怠税は額面金額と同じ額だから", correct: true },
        { text: "消印がなければ2倍だから", correct: false },
        { text: "消印は任意だから", correct: false },
      ],
      explanation:
        "消されていない印紙の額面と同じ額の過怠税です。合計が1000円未満なら1000円です。根拠: 20条3項・4項",
    },
    {
      segments: [
        "印紙税を納付していないことを、調査による決定を予知せずに自ら申し出た場合の過怠税は、",
        "納付しなかった印紙税の額の3倍である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "この場合は税額の1.1倍だから", correct: true },
        { text: "自ら申し出れば過怠税はないから", correct: false },
        { text: "自ら申し出ても2倍だから", correct: false },
      ],
      explanation:
        "納付しなかった額と、その10%の合計額です。根拠: 20条2項",
    },
  ],
};
