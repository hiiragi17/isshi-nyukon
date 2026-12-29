import type { Question } from "@/types";

/** q392 免許の条件と更新(宅地建物取引業法3条・3条の2)。Issue #848 */
export const menkyoJouken2: Question = {
  id: "q392",
  topicId: "q297",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「q390〜q394をtrueにして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q392 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "免許の条件と更新",
  law: "宅地建物取引業法3条・3条の2",
  scenario:
    "宅地建物取引業の免許の条件と更新について、次の記述を判定せよ。",
  lesson: [
    "有効期間と更新。免許の有効期間は5年。満了後も営むには更新を受ける(3条2項・3項)。更新の申請があったのに満了の日までに処分がされないときは、従前の免許は処分がされるまで有効(3条4項)。",
    "条件。免許権者は免許に条件を付し、変更できる(3条の2第1項)。条件は必要な最小限度に限られ、不当な義務を課すものであってはならない(同条2項)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業の免許の有効期間は5年であり、その満了後引き続き宅地建物取引業を営もうとする者は、免許の更新を受けなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "有効期間は5年で、続けるには更新が必要だから", correct: true },
        { text: "免許には有効期間の定めがないから", correct: false },
        { text: "有効期間は3年で、届出をすれば延長されるから", correct: false },
      ],
      explanation:
        "その通り(3条2項・3項)。",
    },
    {
      segments: [
        "免許の更新の申請があったが、有効期間の満了の日までに処分がされないときは、",
        "従前の免許は、有効期間の満了とともに効力を失う。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "処分がされるまで、従前の免許は有効だから", correct: true },
        { text: "満了の日に、更新されたとみなされるから", correct: false },
        { text: "満了後は、届出をした場合だけ営業できるから", correct: false },
      ],
      explanation:
        "誤り。処分がされるまで効力があります(3条4項)。",
    },
    {
      segments: [
        "免許に付す条件は、宅地建物取引業の適正な運営の確保に役立つものであれば、",
        "必要な最小限度を超えるものでもよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "条件は、必要な最小限度のものに限られるから", correct: true },
        { text: "役立つ条件なら、制限なく付けられるから", correct: false },
        { text: "条件は、国土交通大臣免許にしか付けられないから", correct: false },
      ],
      explanation:
        "誤り。必要な最小限度に限られます(3条の2第2項)。",
    },
    {
      segments: [
        "国土交通大臣又は都道府県知事は、免許に付した条件を、",
        "後から変更することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "免許権者は、条件を変更することもできるから", correct: true },
        { text: "条件は、更新のときまで変更できないと定められているから", correct: false },
        { text: "条件の変更には、業者の同意が必要と定められているから", correct: false },
      ],
      explanation:
        "誤り。変更もできます(3条の2第1項)。",
    },
  ],
};
