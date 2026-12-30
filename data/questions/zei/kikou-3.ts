import type { Question } from "@/types";

/** q416 住宅金融支援機構(住宅金融支援機構法13条)。Issue #848 */
export const kikou3: Question = {
  id: "q416",
  topicId: "q54",
  addedAt: "2026-12-30",
  verified: false,
  source: {
    level: "unverified",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と見比べて作問した(AIの下書き照合。人は確認していない)。zei-verification.md q416 参照",
  },
  lawVersion: {
    revisionId: "417AC0000000082_20260401_507AC0000000047",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "unchecked",
  },
  category: "税・その他",
  topic: "住宅金融支援機構",
  law: "住宅金融支援機構法13条",
  scenario:
    "独立行政法人住宅金融支援機構の業務に関する次の記述を判定せよ。",
  lesson: [
    "証券化支援。金融機関の住宅ローン債権を譲り受ける業務などを行う。住宅融資保険法による保険も行う(13条1項1号〜3号)。",
    "直接の貸付け。災害復興建築物、マンションの共用部分の改良など、法律に定める場合に行う(13条1項5号〜)。",
  ],
  choices: [
    {
      segments: [
        "機構は、災害復興建築物の建設又は購入に必要な資金の貸付けを行う。",
      ],
      correct: true,
      reasons: [
        { text: "災害復興の資金は、機構が貸し付けるから", correct: true },
        { text: "機構は、直接の貸付けを一切行わないから", correct: false },
        { text: "災害の資金は、地方公共団体だけが貸し付けるから", correct: false },
      ],
      explanation:
        "その通り(13条1項5号)。",
    },
    {
      segments: [
        "機構は、マンションの共用部分の改良に必要な資金の貸付けを行う。",
      ],
      correct: true,
      reasons: [
        { text: "共用部分の改良資金は、業務に含まれるから", correct: true },
        { text: "マンションは、機構の業務の対象外だから", correct: false },
        { text: "機構が扱うのは、新築の戸建てだけだから", correct: false },
      ],
      explanation:
        "その通り(13条1項7号)。",
    },
    {
      segments: [
        "機構は、住宅融資保険法による保険を行う。",
      ],
      correct: true,
      reasons: [
        { text: "住宅融資保険は、機構の業務だから", correct: true },
        { text: "保険は、民間の保険会社しか行えないから", correct: false },
        { text: "住宅融資保険法は、廃止されているから", correct: false },
      ],
      explanation:
        "その通り(13条1項3号)。",
    },
    {
      segments: [
        "機構は、証券化支援事業の買取型において、",
        "住宅を購入する者に対して、直接、住宅ローンを貸し付ける。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "買取型は、金融機関の貸付債権を譲り受ける仕組みだから", correct: true },
        { text: "買取型は、金融機関に預金をする仕組みだから", correct: false },
        { text: "買取型は、住宅そのものを買い取る仕組みだから", correct: false },
      ],
      explanation:
        "誤り。金融機関の貸付債権を譲り受けます(13条1項1号)。",
    },
  ],
};
