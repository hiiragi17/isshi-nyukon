import type { Question } from "@/types";

/** q279 法定利率と金銭債務の損害賠償(○1つ) */
export const kinsenSaimu: Question = {
  id: "q279",
  topicId: "q279",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #889)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2026-12-27 にかけて2回突き合わせた。verified: true にすることを伝えたうえでの hiiragi17 の「マージする」(別セッション経由。2026-12-27)を受けて verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q279",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "法定利率と金銭債務",
  law: "民法404条・419条",
  scenario: "Aは、Bに対して、金銭の支払を目的とする債権を持っている。次の記述を判定せよ。",
  lesson: [
    "利息が付く債権で、利率の約束がなければ、利息が生じた最初の時点の法定利率による。",
    "法定利率は年3%を出発点に、法務省令の定めで3年ごとに見直される。",
    "金銭債務の不履行の損害賠償は、遅滞の責任を負った最初の時点の法定利率による。約定利率がそれより高ければ約定利率。",
    "債権者は、損害の証明をしなくてよい。",
  ],
  choices: [
    {
      segments: [
        "利息が付く債権で、利率について別段の意思表示がないときは、",
        "利率は、その利息が生じた最初の時点の法定利率による。",
      ],
      correct: true,
      reasons: [
        {
          text: "利率の定めがなければ、利息が生じた最初の時点の法定利率だから",
          correct: true,
        },
        {
          text: "利率の定めがなければ、利息は付かないから",
          correct: false,
        },
        {
          text: "利率は、支払う時点の法定利率になるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(404条1項)。",
    },
    {
      segments: [
        "法定利率は、",
        "年5%で固定されており、変わることはない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "年3%を出発点に、3年ごとに見直される仕組みだから",
          correct: true,
        },
        {
          text: "法定利率は、当事者が合意で決めるものだから",
          correct: false,
        },
        {
          text: "年6%で固定されているから",
          correct: false,
        },
      ],
      explanation:
        "誤り。変動する仕組みです(404条2項・3項)。",
    },
    {
      segments: [
        "Bの支払が遅れた場合、約定利率が法定利率より高くても、",
        "損害賠償の額は、法定利率で計算する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "約定利率が法定利率を超えるときは、約定利率によるから",
          correct: true,
        },
        {
          text: "遅れた場合の賠償は、常に裁判所が決めるから",
          correct: false,
        },
        {
          text: "約定利率が高いときは、賠償を請求できないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。約定利率で計算します(419条1項ただし書)。",
    },
    {
      segments: [
        "金銭の支払が遅れたことの損害賠償を請求するには、Aは、",
        "実際に生じた損害の額を証明しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "金銭債務では、損害の証明は必要ないから",
          correct: true,
        },
        {
          text: "証明が不要なのは、約定利率がある場合だけだから",
          correct: false,
        },
        {
          text: "証明の代わりに、Bの承諾が必要だから",
          correct: false,
        },
      ],
      explanation:
        "誤り。証明なしで請求できます(419条2項)。",
    },
  ],
};
