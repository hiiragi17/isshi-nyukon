import type { Question } from "@/types";

/** q685 印紙税(印紙税法4条・20条)。Issue #1302 */
export const inshizei4: Question = {
  id: "q685",
  topicId: "q29",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q685 参照",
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
  law: "印紙税法4条・20条",
  scenario:
    "印紙税に関して判定せよ。",
  lesson: [
    "国等との共同作成。国等が保存する文書は相手方が作成したものとみなし、相手方が保存する文書は国等が作成したもの(非課税)とみなす(4条5項)。",
    "過怠税。不納付は税額の3倍、調査を予知しない申出なら1.1倍。消印忘れは印紙の額面額。合計が1,000円未満なら1,000円。自ら申し出た1.1倍の過怠税だけなら、この切り上げはない(20条)。",
  ],
  choices: [
    {
      segments: [
        "印紙税を納付していない旨を、調査による過怠税の決定を予知せずに自ら申し出た場合の過怠税は、納付しなかった印紙税の額とその10%の合計額である。",
      ],
      correct: true,
      reasons: [
        { text: "自主的な申出は1.1倍だから", correct: true },
        { text: "3倍だから", correct: false },
        { text: "過怠税がかからないから", correct: false },
      ],
      explanation:
        "調査を予知せず自分から申し出れば、過怠税は1.1倍です。根拠: 20条2項",
    },
    {
      segments: [
        "国と株式会社が共同して作成した契約書のうち、国が保存するものは、",
        "国が作成したものとみなされ、印紙税が課されない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "国が保存する文書は会社が作成したものとみなされるから", correct: true },
        { text: "会社と国の両方が半分ずつ作成したとみなすから", correct: false },
        { text: "契約書はいつでも非課税だから", correct: false },
      ],
      explanation:
        "国が保存する分は、会社が作ったとみなして課税します。根拠: 4条5項",
    },
    {
      segments: [
        "印紙を課税文書にはり付けたが消印をしなかった場合の過怠税は、",
        "消されていない印紙の額面金額の2倍である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "消されていない印紙の額面金額に相当する額だから", correct: true },
        { text: "3倍だから", correct: false },
        { text: "過怠税はかからないから", correct: false },
      ],
      explanation:
        "消印忘れの過怠税は、その印紙の額面と同じ額です。根拠: 20条3項",
    },
    {
      segments: [
        "印紙の消印忘れによる過怠税の合計額が1,000円に満たないときは、",
        "過怠税は徴収されない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "1,000円が徴収されるから", correct: true },
        { text: "500円が徴収されるから", correct: false },
        { text: "切り捨てて0円になるから", correct: false },
      ],
      explanation:
        "合計が1,000円未満なら、1,000円になります。根拠: 20条4項",
    },
  ],
};
