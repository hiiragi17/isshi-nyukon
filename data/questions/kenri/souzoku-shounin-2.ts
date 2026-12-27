import type { Question } from "@/types";

/** q315 熟慮期間と承認・放棄の効力(○3つ) */
export const souzokuShounin2: Question = {
  id: "q315",
  topicId: "q213",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #933)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにしていい」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q315",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "相続の承認と放棄",
  law: "民法915条・919条・921条",
  scenario: "相続の承認と放棄に関する次の記述を、民法の規定に基づいて判定せよ。",
  lesson: [
    "承認や放棄は、自己のために相続の開始があったことを知った時から3か月以内にする。期間は家庭裁判所で伸長できる。",
    "承認や放棄の前に、相続財産を調査できる。",
    "一度した承認・放棄は撤回できない。ただし、総則や親族編の規定による取消しは妨げられない。",
    "期間内に限定承認も放棄もしなければ、単純承認とみなす。",
  ],
  choices: [
    {
      segments: [
        "相続人は、原則として、自己のために相続の開始があったことを知った時から3か月以内に、",
        "単純承認、限定承認又は放棄をしなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "熟慮期間は、自己のために相続の開始があったことを知った時から3か月だから",
          correct: true,
        },
        {
          text: "熟慮期間は、被相続人の死亡の日から1年だから",
          correct: false,
        },
        {
          text: "承認や放棄には、期限がないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(915条1項)。",
    },
    {
      segments: [
        "相続人は、相続の承認又は放棄をする前に、",
        "相続財産の調査をすることができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "承認や放棄の前に、財産を調査できると定められているから",
          correct: true,
        },
        {
          text: "調査をすると、承認したことになるから",
          correct: false,
        },
        {
          text: "調査ができるのは、承認をした後だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り(915条2項)。",
    },
    {
      segments: [
        "相続の承認及び放棄は熟慮期間内でも撤回できないが、",
        "民法の総則や親族編の規定による取消しをすることは妨げられない。",
      ],
      correct: true,
      reasons: [
        {
          text: "撤回はできないが、一定の取消しはできると定められているから",
          correct: true,
        },
        {
          text: "撤回も取消しも、一切できないから",
          correct: false,
        },
        {
          text: "熟慮期間内なら、撤回も自由にできるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(919条1項・2項)。",
    },
    {
      segments: [
        "相続人が熟慮期間内に限定承認も放棄もしなかったときは、",
        "相続の放棄をしたものとみなされる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "期間内に限定承認も放棄もしなければ、単純承認とみなされるから",
          correct: true,
        },
        {
          text: "期間内に何もしなければ、放棄とみなされるから",
          correct: false,
        },
        {
          text: "期間内に何もしなければ、限定承認とみなされるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。単純承認とみなされます(921条2号)。",
    },
  ],
};
