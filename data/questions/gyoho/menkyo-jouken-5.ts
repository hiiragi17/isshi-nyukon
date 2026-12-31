import type { Question } from "@/types";

/** q638 免許の条件と更新(宅建業法3条・3条の2)。Issue #1302 */
export const menkyoJouken5: Question = {
  id: "q638",
  topicId: "q297",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q638 参照",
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
  law: "宅建業法3条・3条の2",
  scenario:
    "宅地建物取引業の免許の更新と条件に関して、次の記述を判定せよ。",
  lesson: [
    "更新。免許の有効期間は5年。更新申請があって満了日までに処分がないときは、処分まで従前の免許が有効。更新後の期間は満了日の翌日から起算する(3条)。",
    "条件。免許には条件を付し、変更できる。条件は必要最小限で、不当な義務を課すものであってはならない(3条の2)。",
  ],
  choices: [
    {
      segments: [
        "免許の更新がなされたときは、新たな有効期間は、従前の免許の有効期間の満了の日の翌日から起算される。",
      ],
      correct: true,
      reasons: [
        { text: "翌日起算と定められているから", correct: true },
        { text: "更新処分の日から起算するから", correct: false },
        { text: "申請の日から起算するから", correct: false },
      ],
      explanation:
        "更新後の期間は、前の満了日の翌日から数えます。根拠: 3条5項",
    },
    {
      segments: [
        "更新の申請があった場合において、満了日までに処分がされないときは、",
        "満了後は、新たな処分があるまで業を営むことができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "従前の免許は処分まで有効だから", correct: true },
        { text: "満了と同時に失効するから", correct: false },
        { text: "仮免許が必要だから", correct: false },
      ],
      explanation:
        "処分が出るまで、前の免許のまま営めます。根拠: 3条4項",
    },
    {
      segments: [
        "免許の更新を受けようとする者について、",
        "有効期間は3年に短縮されるのが原則である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "有効期間は5年だから", correct: true },
        { text: "更新のたびに短くなるから", correct: false },
        { text: "事務所の数で変わるから", correct: false },
      ],
      explanation:
        "免許の有効期間は5年です。根拠: 3条2項",
    },
    {
      segments: [
        "免許に付す条件は、宅地建物取引業の適正な運営の確保のためであれば、",
        "必要最小限度を超えるものや、不当な義務を課すものでもよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "最小限度で不当な義務を課せないから", correct: true },
        { text: "目的が正当なら何でも付せるから", correct: false },
        { text: "知事の裁量に制限はないから", correct: false },
      ],
      explanation:
        "条件は、必要最小限で、不当な義務は課せません。根拠: 3条の2第2項",
    },
  ],
};
