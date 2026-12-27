import type { Question } from "@/types";

/** q310 無権代理の追認・催告・取消し(○3つ) */
export const mukenDairi3: Question = {
  id: "q310",
  topicId: "q3",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #927)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにしていい」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q310",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "無権代理",
  law: "民法113条〜116条",
  scenario: "Bは、代理権がないのに、Aの代理人としてCと契約を締結した(表見代理は成立しないものとする)。次の記述を判定せよ。",
  lesson: [
    "無権代理の契約は、本人が追認しなければ、本人に効力が生じない。",
    "相手方は、本人に相当の期間を定めて催告できる。期間内に確答がなければ、追認拒絶とみなす。",
    "相手方は、本人が追認しない間は取り消せる。ただし、契約の時に代理権がないと知っていた相手方は取り消せない。",
    "追認は、別段の意思表示がなければ、契約の時にさかのぼる。ただし、第三者の権利は害せない。",
  ],
  choices: [
    {
      segments: [
        "Bがした契約は、",
        "Aが追認をしなければ、Aに対してその効力を生じない。",
      ],
      correct: true,
      reasons: [
        {
          text: "無権代理の契約は、本人の追認がなければ本人に効力が生じないから",
          correct: true,
        },
        {
          text: "無権代理の契約も、当然に本人に効力が生じるから",
          correct: false,
        },
        {
          text: "無権代理の契約は、追認しても効力が生じないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(113条1項)。",
    },
    {
      segments: [
        "Cは、Aに対して相当の期間を定めて追認するかどうかを催告でき、",
        "Aがその期間内に確答をしないときは、追認を拒絶したものとみなされる。",
      ],
      correct: true,
      reasons: [
        {
          text: "期間内に本人の確答がないときは、追認拒絶とみなされるから",
          correct: true,
        },
        {
          text: "確答がないときは、追認したものとみなされるから",
          correct: false,
        },
        {
          text: "催告ができるのは、本人の側だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り(114条)。",
    },
    {
      segments: [
        "Aが追認をした場合、その追認は、別段の意思表示がないときは、",
        "契約の時にさかのぼって効力を生ずる。ただし、第三者の権利を害することはできない。",
      ],
      correct: true,
      reasons: [
        {
          text: "追認は、原則として契約の時にさかのぼるから",
          correct: true,
        },
        {
          text: "追認は、追認の時から将来に向かってだけ効力を生ずるから",
          correct: false,
        },
        {
          text: "追認すれば、第三者の権利も当然に消えるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(116条)。",
    },
    {
      segments: [
        "契約の時に、Bに代理権がないことをCが知っていた場合でも、",
        "Cは、Aが追認をしない間は、契約を取り消すことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "契約の時に代理権がないことを知っていた相手方は、取り消せないから",
          correct: true,
        },
        {
          text: "相手方は、知っていたかにかかわらず取り消せるから",
          correct: false,
        },
        {
          text: "取消しができるのは、本人だけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。知っていた相手方は取り消せません(115条ただし書)。",
    },
  ],
};
