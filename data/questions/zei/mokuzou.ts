import type { Question } from "@/types";

/** q303 木造建築物の柱・筋かい・防腐措置(○3つ) */
export const mokuzou: Question = {
  id: "q303",
  topicId: "q56",
  addedAt: "2026-12-27",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #918)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「いっしそのように続けて」(別セッションのカードで許可された「#920 を確認して true にし、レビューが通ったらマージ」)で verified: true にした。人は原文を確認していない。記録は docs/verification/zei-verification.md の q303",
  },
  lawVersion: {
    revisionId: "325CO0000000338_20251201_507CO0000000377",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2025-12-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日と基準日が一致しないので checked。",
  },
  category: "税・その他",
  topic: "建物",
  law: "建築基準法施行令43条・45条・49条",
  scenario: "木造の建築物の構造について、建築基準法施行令に基づき、次の記述を判定せよ。",
  lesson: [
    "階数2以上の建築物の隅柱などは、原則として通し柱。接合部を同等以上に補強すればよい。",
    "圧縮力を負担する筋かいは厚さ3cm以上・幅9cm以上の木材など。引張力は厚さ1.5cm以上・幅9cm以上の木材や径9mm以上の鉄筋など。",
    "筋かいには欠込みをしない(たすき掛けでやむを得ず、補強した場合を除く)。",
    "柱・筋かい・土台の地面から1m以内は防腐措置。必要に応じてしろあり対策。",
  ],
  choices: [
    {
      segments: [
        "階数が2以上の木造の建築物の隅柱は、接合部を通し柱と同等以上の耐力を有するように補強した場合を除き、",
        "通し柱としなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "隅柱は、同等以上の補強をした場合を除き、通し柱だから",
          correct: true,
        },
        {
          text: "通し柱は、3階建て以上の場合にだけ必要だから",
          correct: false,
        },
        {
          text: "隅柱は、どんな場合も通し柱でなくてよいから",
          correct: false,
        },
      ],
      explanation:
        "その通り(43条5項)。",
    },
    {
      segments: [
        "筋かいには、たすき掛けにするためにやむを得ず必要な補強を行った場合を除き、",
        "欠込みをしてはならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "筋かいには、原則として欠込みが禁じられているから",
          correct: true,
        },
        {
          text: "筋かいには、自由に欠込みをしてよいから",
          correct: false,
        },
        {
          text: "欠込みが禁じられるのは、鉄筋の筋かいだけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り(45条4項)。",
    },
    {
      segments: [
        "構造耐力上主要な部分である柱、筋かい及び土台のうち、地面から1メートル以内の部分には、",
        "有効な防腐措置を講じなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "地面から1m以内の部分は、防腐措置が義務だから",
          correct: true,
        },
        {
          text: "防腐措置は、任意の措置だから",
          correct: false,
        },
        {
          text: "防腐措置が必要なのは、土台の上面だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り(49条2項)。",
    },
    {
      segments: [
        "圧縮力を負担する筋かいには、",
        "厚さ1.5センチメートルで幅9センチメートルの木材を使用すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "圧縮力を負担する筋かいは、厚さ3cm以上で幅9cm以上の木材などが必要だから",
          correct: true,
        },
        {
          text: "圧縮力も引張力も、厚さ1.5cm以上で足りるから",
          correct: false,
        },
        {
          text: "筋かいには、太さの定めがないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。圧縮側は厚さ3cm以上です(45条2項)。",
    },
  ],
};
