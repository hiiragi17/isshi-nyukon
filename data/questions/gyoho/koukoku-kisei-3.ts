import type { Question } from "@/types";

/** q307 誇大広告の禁止と工事完了前の制限(○1つ) */
export const koukokuKisei3: Question = {
  id: "q307",
  topicId: "q6",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #923)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにしていい」で verified: true にした。人は原文を確認していない。記録は docs/verification/gyoho-verification.md の q307",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "宅建業法",
  topic: "広告規制",
  law: "宅建業法32条・33条・36条",
  scenario: "宅地建物取引業者の広告と契約の制限に関する次の記述を、宅地建物取引業法に基づいて判定せよ。",
  lesson: [
    "著しく事実に相違する表示や、実際より著しく優良・有利と誤認させる表示は禁止。",
    "工事完了前は、必要な許可や確認などがあった後でなければ、売買その他の業務の広告ができない。",
    "同じ時期の契約締結の制限は、売買と交換が対象で、貸借の代理・媒介は含まれない。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者は、業務に関して広告をするとき、交通その他の利便について、",
        "著しく事実に相違する表示をしてはならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "利便についての著しく事実と違う表示は、禁止されているから",
          correct: true,
        },
        {
          text: "禁止されるのは、代金についての表示だけだから",
          correct: false,
        },
        {
          text: "交通の利便は、広告の規制の対象外だから",
          correct: false,
        },
      ],
      explanation:
        "その通り(32条)。",
    },
    {
      segments: [
        "建物の建築に関する工事の完了前であっても、建築確認の申請をしていれば、",
        "宅地建物取引業者は、その建物の売買の広告をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "建築確認などがあった後でなければ、広告はできないから",
          correct: true,
        },
        {
          text: "申請中と表示すれば、広告はできるから",
          correct: false,
        },
        {
          text: "工事が始まっていれば、広告はできるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。確認があった後でなければ広告できません(33条)。",
    },
    {
      segments: [
        "建物の建築に関する工事の完了前で、建築確認を受ける前であるときは、",
        "宅地建物取引業者は、その建物の貸借の媒介をすることもできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "契約締結の時期の制限は、売買と交換が対象で、貸借の媒介は含まれないから",
          correct: true,
        },
        {
          text: "確認の前は、どんな取引の媒介もできないから",
          correct: false,
        },
        {
          text: "貸借の媒介には、そもそも宅建業の免許がいらないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。36条の制限に、貸借の媒介は含まれません。",
    },
    {
      segments: [
        "実際のものよりも著しく優良であると人を誤認させる広告をしても、",
        "誤認して損害を受けた人がいなければ、宅地建物取引業法に違反しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "誤認させるような表示をすること自体が、禁止されているから",
          correct: true,
        },
        {
          text: "違反になるのは、契約が成立した場合だけだから",
          correct: false,
        },
        {
          text: "違反になるのは、損害が生じた場合だけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。表示そのものが禁止されています(32条)。",
    },
  ],
};
