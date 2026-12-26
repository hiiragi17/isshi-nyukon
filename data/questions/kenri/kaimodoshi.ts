import type { Question } from "@/types";

/** q274 買戻しの特約の期間と対抗力(○3つ) */
export const kaimodoshi: Question = {
  id: "q274",
  topicId: "q274",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #883)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「True にして」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q274",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "買戻し",
  law: "民法579条・580条・581条",
  scenario: "Aは、自分の土地をBに売り、同時に買戻しの特約をした。次の記述を判定せよ。",
  lesson: [
    "買戻しの特約は、売買契約と同時にする。",
    "期間は10年まで。期間を定めたら、後で延ばせない。",
    "期間を定めなければ、5年以内に買い戻す。",
    "売買と同時に特約を登記すれば、第三者に対抗できる。",
  ],
  choices: [
    {
      segments: [
        "Aは、Bが支払った代金(別に合意した金額があればその額)と契約の費用を返して、",
        "売買を解除することができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "代金と費用を返して解除するのが、買戻しだから",
          correct: true,
        },
        {
          text: "買戻しは、時価で買い直す制度だから",
          correct: false,
        },
        {
          text: "買戻しには、Bの承諾が改めて必要だから",
          correct: false,
        },
      ],
      explanation:
        "その通り。これが買戻しの仕組みです(579条)。",
    },
    {
      segments: [
        "買戻しの期間を15年と定めたときは、",
        "その期間は10年となる。",
      ],
      correct: true,
      reasons: [
        {
          text: "10年より長い期間を定めると、10年になるから",
          correct: true,
        },
        {
          text: "10年を超える定めは、特約全体が無効になるから",
          correct: false,
        },
        {
          text: "期間は、当事者が自由に定められるから",
          correct: false,
        },
      ],
      explanation:
        "その通り。上限は10年です(580条1項)。",
    },
    {
      segments: [
        "買戻しの期間を3年と定めた場合でも、",
        "AとBが合意すれば、後から期間を延ばすことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "期間を定めたときは、後で延ばせないから",
          correct: true,
        },
        {
          text: "延ばせないのは、登記をした場合だけだから",
          correct: false,
        },
        {
          text: "期間は、Aだけの意思で延ばせるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。定めた期間は延ばせません(580条2項)。",
    },
    {
      segments: [
        "売買契約と同時に買戻しの特約を登記したときは、",
        "Aは、買戻しを第三者に対抗することができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "同時に特約を登記すると、第三者に対抗できるから",
          correct: true,
        },
        {
          text: "買戻しは、登記をしても第三者に対抗できないから",
          correct: false,
        },
        {
          text: "登記は、売買の後いつしても同じだから",
          correct: false,
        },
      ],
      explanation:
        "その通り。転売されても買い戻せます(581条1項)。",
    },
  ],
};
