import type { Question } from "@/types";

/** q821 広告開始時期の制限・取引態様の明示(宅建業法32条〜34条・36条)。Issue #1408 */
export const koukokuKaishi6: Question = {
  id: "q821",
  topicId: "q73",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「レビュー通ってるのならマージして次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q821 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "広告開始時期の制限・取引態様の明示",
  law: "宅建業法32条〜34条・36条",
  scenario:
    "宅地建物取引業者の広告と契約締結の時期に関して判定せよ。",
  lesson: [
    "未完成物件は、必要な許可や建築確認の後でなければ、広告(33条)も、売買・交換の契約や媒介(36条)もできない。広告では取引態様を明示する(34条)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者は、開発許可を受ける前の造成工事完了前の宅地について、相手方が宅地建物取引業者であっても、自ら売主として売買契約を締結してはならない。",
      ],
      correct: true,
      reasons: [
        { text: "36条は相手が業者でも適用されるから", correct: true },
        { text: "業者間の取引には適用されないから", correct: false },
        { text: "予約なら締結できるから", correct: false },
      ],
      explanation:
        "許可の前は、相手が業者でも契約できません。根拠: 36条",
    },
    {
      segments: [
        "宅地建物取引業者は、建築確認の後であれば、工事の完了前の建物についても、売買の広告をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "確認の後は広告の制限がないから", correct: true },
        { text: "完了するまで広告できないから", correct: false },
        { text: "完了前は媒介だけできるから", correct: false },
      ],
      explanation:
        "建築確認を受けた後なら、完成前でも広告できます。根拠: 33条",
    },
    {
      segments: [
        "宅地建物取引業者は、宅地の現在又は将来の利用の制限について、著しく事実に相違する表示をしてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "利用の制限は誇大広告禁止の対象だから", correct: true },
        { text: "対象は価格と面積だけだから", correct: false },
        { text: "将来のことは表示の対象外だから", correct: false },
      ],
      explanation:
        "利用の制限も、誇大広告の禁止の対象です。根拠: 32条",
    },
    {
      segments: [
        "宅地建物取引業者は、自ら当事者となって建物を交換する場合の広告では、",
        "取引態様の別を明示する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "当事者となる交換も取引態様の明示が必要だから", correct: true },
        { text: "明示は媒介の場合に限るから", correct: false },
        { text: "交換は宅建業の取引でないから", correct: false },
      ],
      explanation:
        "自分が当事者になる交換でも、取引態様を明示します。根拠: 34条1項",
    },
  ],
};
