import type { Question } from "@/types";

/** q291 第三者の権利の発生と、当事者の変更・解除(○3つ) */
export const daisanshaKeiyaku: Question = {
  id: "q291",
  topicId: "q291",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #904)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「かくにんしてtrueにして」(別セッション経由)で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q291",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "第三者のためにする契約",
  law: "民法537条・538条・539条",
  scenario: "AがBに対し、第三者Cへ給付をすることを約した。この第三者のためにする契約について、次の記述を判定せよ。",
  lesson: [
    "第三者は、債務者に直接、給付を請求できる。",
    "第三者の権利は、第三者が債務者に対して利益を受ける意思を表示した時に発生する。",
    "契約の時に第三者がまだいない場合や、特定していない場合でも、契約の効力は妨げられない。",
    "権利が発生したあとは、当事者は変更も消滅もできない。債務者が履行しないときの解除には、第三者の承諾がいる。",
    "債務者は、契約にもとづく抗弁を第三者にも主張できる。",
  ],
  choices: [
    {
      segments: [
        "第三者のためにする契約で、第三者の権利は、",
        "第三者が債務者に対して、契約の利益を受ける意思を表示した時に発生する。",
      ],
      correct: true,
      reasons: [
        {
          text: "受益の意思表示があった時に権利が発生するから",
          correct: true,
        },
        {
          text: "契約が成立した時に、当然に権利が発生するから",
          correct: false,
        },
        {
          text: "第三者の権利は、登記をした時に発生するから",
          correct: false,
        },
      ],
      explanation:
        "その通り(537条3項)。",
    },
    {
      segments: [
        "第三者のためにする契約は、契約の成立の時に第三者が現に存在しないときは、",
        "効力を生じない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "第三者がまだ存在しなくても、契約の効力は妨げられないから",
          correct: true,
        },
        {
          text: "第三者がいなければ、権利の相手がなく無効だから",
          correct: false,
        },
        {
          text: "設立中の法人のためには、契約できないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。効力は妨げられません(537条2項)。",
    },
    {
      segments: [
        "第三者のためにする契約で第三者の権利が発生した後は、契約の当事者は、",
        "その権利を変更し、または消滅させることができない。",
      ],
      correct: true,
      reasons: [
        {
          text: "発生した権利は、当事者が勝手に変えられないから",
          correct: true,
        },
        {
          text: "当事者の合意があれば、いつでも消せるから",
          correct: false,
        },
        {
          text: "債務者だけの意思で、変更できるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(538条1項)。",
    },
    {
      segments: [
        "第三者のためにする契約の債務者は、",
        "その契約にもとづく抗弁を、利益を受ける第三者に対しても主張できる。",
      ],
      correct: true,
      reasons: [
        {
          text: "第三者の権利は、もとの契約にもとづくものだから",
          correct: true,
        },
        {
          text: "抗弁は、契約の相手方にしか主張できないから",
          correct: false,
        },
        {
          text: "受益の意思表示があると、抗弁はなくなるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(539条)。",
    },
  ],
};
