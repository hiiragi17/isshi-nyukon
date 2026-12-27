import type { Question } from "@/types";

/** q297 免許に付す条件と、更新後の有効期間(○3つ) */
export const menkyoJouken: Question = {
  id: "q297",
  topicId: "q297",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #911)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにして」で verified: true にした。人は原文を確認していない。記録は docs/verification/gyoho-verification.md の q297",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "宅建業法",
  topic: "免許の条件と更新",
  law: "宅地建物取引業法3条・3条の2",
  scenario: "宅地建物取引業の免許の条件と更新について、次の記述を判定せよ。",
  lesson: [
    "免許の有効期間は5年。続けて営むには更新を受ける。",
    "免許権者は、免許(更新を含む)に条件を付し、変更できる。",
    "条件は必要最小限度に限られ、不当な義務を課すものであってはならない。",
    "更新の処分が満了の日までにされないときは、従前の免許は処分まで有効。更新されたら、有効期間は従前の満了の日の翌日から数える。",
  ],
  choices: [
    {
      segments: [
        "国土交通大臣又は都道府県知事は、",
        "宅地建物取引業の免許に条件を付し、及びこれを変更することができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "免許権者は、免許に条件を付けることも変更することもできるから",
          correct: true,
        },
        {
          text: "免許は、無条件で与えなければならないから",
          correct: false,
        },
        {
          text: "条件を付けられるのは、国土交通大臣だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り(3条の2第1項)。",
    },
    {
      segments: [
        "免許に付す条件は、宅地建物取引業の適正な運営に必要であれば、",
        "免許を受ける者に不当な義務を課することとなるものでもよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "条件は、不当な義務を課することとならないものでなければならないから",
          correct: true,
        },
        {
          text: "必要があれば、どのような条件でも付けられるから",
          correct: false,
        },
        {
          text: "条件で不当な義務を課せるのは、大臣免許の場合だけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。不当な義務を課す条件は付けられません(3条の2第2項)。",
    },
    {
      segments: [
        "国土交通大臣又は都道府県知事は、",
        "免許の更新をするときにも、その免許に条件を付すことができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "条件を付せる免許には、更新も含まれるから",
          correct: true,
        },
        {
          text: "条件は、最初の免許にしか付けられないから",
          correct: false,
        },
        {
          text: "更新は届出なので、条件を付ける余地がないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(3条の2第1項)。",
    },
    {
      segments: [
        "免許の更新の申請について有効期間の満了の日までに処分がされず、満了後に免許の更新がされた場合、",
        "新たな有効期間は、従前の免許の有効期間の満了の日の翌日から起算される。",
      ],
      correct: true,
      reasons: [
        {
          text: "更新された免許の有効期間は、従前の満了の日の翌日から数えるから",
          correct: true,
        },
        {
          text: "有効期間は、更新の処分がされた日から数えるから",
          correct: false,
        },
        {
          text: "有効期間は、更新の申請をした日から数えるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(3条5項)。",
    },
  ],
};
