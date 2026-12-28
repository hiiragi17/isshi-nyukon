import type { Question } from "@/types";

/** q320 追完の方法と通知期間(○3つ) */
export const keiyakuFutekigou2: Question = {
  id: "q320",
  topicId: "q40",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #940)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにして」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q320",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "契約不適合責任",
  law: "民法562条・563条・566条",
  scenario: "AがBに物を売り、引き渡した物が契約の内容に適合しなかった。民法の規定に基づいて、次の記述を判定せよ。",
  lesson: [
    "買主は、修補、代替物の引渡し又は不足分の引渡しによる追完を請求できる。",
    "買主の責めによる不適合では、追完や代金減額は請求できない。",
    "代金減額は原則として催告が必要。追完の拒絶が明確なときなどは、催告は不要。",
    "1年以内の通知の定めは、種類又は品質の不適合のもの。",
  ],
  choices: [
    {
      segments: [
        "売主は、買主に不相当な負担を課するものでないときは、",
        "買主が請求した方法と異なる方法による履行の追完をすることができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "買主に不相当な負担がなければ、別の方法で追完できるから",
          correct: true,
        },
        {
          text: "追完の方法は、常に買主が指定した方法に限られるから",
          correct: false,
        },
        {
          text: "追完の方法は、売主が自由に決められるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(562条1項ただし書)。",
    },
    {
      segments: [
        "不適合が買主の責めに帰すべき事由によるものであるときは、",
        "買主は、履行の追完を請求することができない。",
      ],
      correct: true,
      reasons: [
        {
          text: "買主の責めによる不適合では、追完を請求できないから",
          correct: true,
        },
        {
          text: "買主に責任があっても、追完は請求できるから",
          correct: false,
        },
        {
          text: "追完を請求できないのは、売主に責任がないときだから",
          correct: false,
        },
      ],
      explanation:
        "その通り(562条2項)。",
    },
    {
      segments: [
        "不適合が買主の責めによるものでない場合において、売主が追完を拒絶する意思を明確に表示したときは、買主は、催告をすることなく、",
        "直ちに代金の減額を請求することができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "追完の拒絶が明確なときは、催告が不要だから",
          correct: true,
        },
        {
          text: "代金減額には、どんな場合も催告が必要だから",
          correct: false,
        },
        {
          text: "追完を拒絶されると、代金減額は請求できないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(563条2項2号・3項)。",
    },
    {
      segments: [
        "引き渡された物の数量が契約の内容に適合しない場合、買主がその不適合を知った時から1年以内に通知しないと、",
        "民法566条により、履行の追完を請求することができなくなる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "566条の通知期間は、種類又は品質の不適合についての定めだから",
          correct: true,
        },
        {
          text: "566条の通知期間は、数量の不適合にも適用されるから",
          correct: false,
        },
        {
          text: "数量の不適合では、そもそも追完を請求できないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。566条は種類又は品質の不適合の定めです。",
    },
  ],
};
