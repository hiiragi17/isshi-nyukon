import type { Question } from "@/types";

/** q401 広告規制(宅建業法32条・33条・36条)。Issue #848 */
export const koukokuKisei4: Question = {
  id: "q401",
  topicId: "q6",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにするだけ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q401 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "広告規制",
  law: "宅建業法32条・33条・36条",
  scenario:
    "宅地建物取引業者の広告と契約の制限に関する次の記述を、宅地建物取引業法に基づいて判定せよ。",
  lesson: [
    "誇大広告の禁止。所在、規模、形質、利用の制限、環境、交通、代金や借賃、金銭の貸借のあっせんなどについて、著しく事実に相違する表示や、実際より著しく優良・有利と誤認させる表示は禁止(32条)。",
    "時期の制限。工事の完了前は、必要な許可や確認などがあった後でなければ、広告も、売買・交換の契約締結もできない(33条・36条)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者は、広告をするとき、宅地の将来の利用の制限について、著しく事実に相違する表示をしてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "将来の利用の制限も、禁止の対象だから", correct: true },
        { text: "対象は、現在の利用の制限だけだから", correct: false },
        { text: "利用の制限は、買主が調べる事項だから", correct: false },
      ],
      explanation:
        "その通り。将来の制限も対象です(32条)。",
    },
    {
      segments: [
        "宅地の造成に関する工事の完了前で、必要な開発許可を受ける前は、宅地建物取引業者は、その宅地の売買の広告をしてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "開発許可があった後でなければ、広告できないから", correct: true },
        { text: "開発許可を申請していれば、広告できるから", correct: false },
        { text: "造成工事に着手していれば、広告できるから", correct: false },
      ],
      explanation:
        "その通り(33条)。",
    },
    {
      segments: [
        "宅地建物取引業者は、代金に関する金銭の貸借のあっせんについて、実際のものよりも著しく有利であると人を誤認させる表示をしてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "貸借のあっせんの表示も、禁止の対象だから", correct: true },
        { text: "禁止されるのは、物件の内容の表示だけだから", correct: false },
        { text: "融資の条件は、金融機関が決めるから", correct: false },
      ],
      explanation:
        "その通り(32条)。",
    },
    {
      segments: [
        "宅地の造成に関する工事の完了前で、開発許可を申請している段階であれば、",
        "宅地建物取引業者は、その宅地の交換の契約を締結することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "許可があった後でなければ、交換の契約も締結できないから", correct: true },
        { text: "制限されるのは、売買の契約だけだから", correct: false },
        { text: "交換の契約には、制限がないから", correct: false },
      ],
      explanation:
        "誤り。交換も許可の後でなければ締結できません(36条)。",
    },
  ],
};
