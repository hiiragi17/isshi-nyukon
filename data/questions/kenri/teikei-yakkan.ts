import type { Question } from "@/types";

/** q290 定型約款の合意みなし・内容の表示・変更(○1つ) */
export const teikeiYakkan: Question = {
  id: "q290",
  topicId: "q290",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #903)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「かくにんしてtrueにして」(別セッション経由)で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q290",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "定型約款",
  law: "民法548条の2・548条の3・548条の4",
  scenario: "民法の定型約款について、次の記述を判定せよ。",
  lesson: [
    "定型取引をする合意をした人は、定型約款を契約の内容とする旨を合意したとき、または準備者があらかじめその旨を表示していたときは、個別の条項にも合意したとみなされる。",
    "相手方の権利を制限したり義務を重くしたりする条項で、信義則に反して相手方の利益を一方的に害するものは、合意しなかったものとみなされる。",
    "準備者は、合意の前や合意の後の相当の期間内に請求されたら、遅れずに内容を示す。先に書面などで渡していれば不要。",
    "変更は、相手方の一般の利益に合うときや、目的に反せず合理的なときにできる。効力が始まる時期を定めて周知する。",
  ],
  choices: [
    {
      segments: [
        "定型取引をすることに合意した者は、定型約款を契約の内容とする旨を合意したときは、",
        "定型約款の個別の条項についても合意をしたものとみなされる。",
      ],
      correct: true,
      reasons: [
        {
          text: "契約の内容とする合意があれば、個別の条項も合意とみなされるから",
          correct: true,
        },
        {
          text: "条項を一つずつ読んで同意しなければ、効力がないから",
          correct: false,
        },
        {
          text: "定型約款は、裁判所の認可で効力が生じるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(548条の2第1項1号)。",
    },
    {
      segments: [
        "定型約款の条項のうち、相手方の権利を制限し、信義則に反してその利益を一方的に害するものであっても、",
        "合意をしたものとみなされる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "そのような条項は、合意しなかったものとみなされるから",
          correct: true,
        },
        {
          text: "定型約款の条項は、内容を問わず有効になるから",
          correct: false,
        },
        {
          text: "そのような条項は、契約の全体を無効にするから",
          correct: false,
        },
      ],
      explanation:
        "誤り。合意しなかったものとみなされます(548条の2第2項)。",
    },
    {
      segments: [
        "定型約款を準備した者は、定型取引の合意の前に相手方から内容の表示を請求されても、書面などを渡していなければ、",
        "正当な事由がなくても、表示を拒んで定型約款を契約の内容にできる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "合意の前の請求を正当な事由なく拒むと、みなし合意の規定が適用されないから",
          correct: true,
        },
        {
          text: "内容の表示は、準備者の自由だから",
          correct: false,
        },
        {
          text: "表示の請求ができるのは、合意の後だけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。拒むと、合意したとみなす規定は適用されません(548条の3第2項)。",
    },
    {
      segments: [
        "定型約款の変更が、相手方の一般の利益に適合するものであっても、",
        "相手方と個別に合意をしなければ、契約の内容を変更できない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "一般の利益に合う変更は、個別の合意なしでできるから",
          correct: true,
        },
        {
          text: "契約の変更には、必ず全員の合意が必要だから",
          correct: false,
        },
        {
          text: "定型約款は、一度定めたら変更できないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。個別の合意なしで変更できます(548条の4第1項1号)。",
    },
  ],
};
