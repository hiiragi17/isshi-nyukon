import type { Question } from "@/types";

/** q787 住宅金融支援機構(独立行政法人住宅金融支援機構法13条)。Issue #1408 */
export const kikou6: Question = {
  id: "q787",
  topicId: "q54",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「業法と税を優先して作る」(2027-01-01)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q787 参照",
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
    "住宅金融支援機構の業務に関して判定せよ。",
  lesson: [
    "機構は、民間の住宅ローン債権の買取りと保証(証券化支援)、融資保険、災害復興などの直接融資、団体信用生命保険などを行う(13条)。",
  ],
  choices: [
    {
      segments: [
        "機構は、災害復興建築物の建設又は購入に必要な資金の貸付けを行う。",
      ],
      correct: true,
      reasons: [
        { text: "災害復興の直接融資は機構の業務だから", correct: true },
        { text: "機構は直接の融資を一切行わないから", correct: false },
        { text: "災害復興の融資は都道府県だけが行うから", correct: false },
      ],
      explanation:
        "災害復興建築物の資金は、直接貸し付けます。根拠: 13条1項5号",
    },
    {
      segments: [
        "機構は、貸付けを受けた者とあらかじめ契約を締結し、その者が死亡した場合の生命保険の保険金を債務の弁済に充てる業務を行う。",
      ],
      correct: true,
      reasons: [
        { text: "団体信用生命保険の業務は機構の業務だから", correct: true },
        { text: "生命保険に関する業務はできないから", correct: false },
        { text: "保険金は相続人に支払うから", correct: false },
      ],
      explanation:
        "死亡時の保険金で債務を弁済する業務があります。根拠: 13条1項12号",
    },
    {
      segments: [
        "機構は、住宅融資保険法による保険を行う。",
      ],
      correct: true,
      reasons: [
        { text: "住宅融資保険は機構の業務だから", correct: true },
        { text: "融資保険は民間の保険会社だけが行うから", correct: false },
        { text: "機構は保険業務を行えないから", correct: false },
      ],
      explanation:
        "住宅融資保険法による保険は、機構の業務です。根拠: 13条1項3号",
    },
    {
      segments: [
        "機構の証券化支援事業のうち貸付債権の譲受けは、",
        "機構が自ら住宅の購入者に直接貸し付けた債権を、金融機関に譲り渡すものである。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "金融機関の貸付債権を機構が譲り受けるから", correct: true },
        { text: "機構が建物を買い取るものだから", correct: false },
        { text: "借主の債務を機構が免除するものだから", correct: false },
      ],
      explanation:
        "金融機関の貸付債権を、機構が譲り受けます。根拠: 13条1項1号",
    },
  ],
};
