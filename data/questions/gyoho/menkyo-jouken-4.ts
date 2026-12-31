import type { Question } from "@/types";

/** q602 免許の条件・有効期間・更新後の起算(宅建業法3条・3条の2)。Issue #1196 */
export const menkyoJouken4: Question = {
  id: "q602",
  topicId: "q297",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q602 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "免許の条件・有効期間・更新後の起算",
  law: "宅建業法3条・3条の2",
  scenario:
    "宅建業の免許の条件と有効期間に関して、次の記述を判定せよ。",
  lesson: [
    "条件。免許(更新を含む)には条件を付し、変更できる。必要最小限度で、不当な義務を課さないものに限る(3条の2)。",
    "更新。有効期間は5年。更新の申請があり期間満了までに処分がなければ、処分まで従前の免許が効力を持つ。更新後の期間は満了日の翌日から起算(3条2項〜5項)。",
  ],
  choices: [
    {
      segments: [
        "免許の更新の申請に対する処分が有効期間の満了後にされ、免許が更新されたときは、新しい有効期間は、従前の有効期間の満了の日の翌日から起算される。",
      ],
      correct: true,
      reasons: [
        { text: "満了日の翌日から起算するから", correct: true },
        { text: "処分の日から起算するから", correct: false },
        { text: "申請の日から起算するから", correct: false },
      ],
      explanation:
        "その通り(3条5項)。",
    },
    {
      segments: [
        "国土交通大臣又は都道府県知事が免許に条件を付すことができるのは、",
        "新規の免許の場合だけで、更新のときは付せない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "更新も「免許」に含まれるから", correct: true },
        { text: "更新は届出だから", correct: false },
        { text: "大臣免許だけだから", correct: false },
      ],
      explanation:
        "誤り。更新を含む免許に条件を付せます(3条の2第1項)。",
    },
    {
      segments: [
        "免許の条件は、宅建業の適正な運営を確保するためであれば、",
        "免許を受ける者に不当な義務を課すものであってもよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "不当な義務を課すことはできないから", correct: true },
        { text: "公益のためなら可能だから", correct: false },
        { text: "業者の同意があればよいから", correct: false },
      ],
      explanation:
        "誤り。必要最小限度で、不当な義務を課さないものに限ります(3条の2第2項)。",
    },
    {
      segments: [
        "免許の更新の申請をしたが、有効期間の満了の日までに処分がされないときは、",
        "満了の日の翌日から、新しい処分があるまで営業できない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "従前の免許の効力が続くから", correct: true },
        { text: "仮の免許が必要だから", correct: false },
        { text: "満了で失効するから", correct: false },
      ],
      explanation:
        "誤り。処分がされるまで従前の免許はなお効力があります(3条4項)。",
    },
  ],
};
