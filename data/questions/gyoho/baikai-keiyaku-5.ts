import type { Question } from "@/types";

/** q549 媒介契約(電磁的方法と代理への準用)(宅地建物取引業法34条の2・34条の3)。Issue #1096 */
export const baikaiKeiyaku5: Question = {
  id: "q549",
  topicId: "q14",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q549 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "媒介契約(電磁的方法と代理への準用)",
  law: "宅地建物取引業法34条の2・34条の3",
  scenario:
    "宅地建物取引業者Aが、Bから宅地の売買の媒介又は代理を依頼された場合について、次の記述を判定せよ。",
  lesson: [
    "更新と特約。専任媒介の有効期間は3か月まで。依頼者の申出で更新でき、更新の時から3か月を超えられない(34条の2第3項・4項)。3〜6項と8項・9項に反する特約は無効(10項)。",
    "交付と準用。書面の交付に代えて、依頼者の承諾を得て電磁的方法で提供できる(11項)。代理の依頼にも34条の2が準用される(34条の3)。",
  ],
  choices: [
    {
      segments: [
        "Aは、依頼者Bの承諾を得て、媒介契約書面の交付に代え、当該書面に記載すべき事項を、国土交通省令で定める電磁的方法により提供することができる。",
      ],
      correct: true,
      reasons: [
        { text: "承諾を得れば電磁的方法で提供できるから", correct: true },
        { text: "書面の交付が常に必要だから", correct: false },
        { text: "Bの承諾は不要だから", correct: false },
      ],
      explanation:
        "その通り(34条の2第11項)。",
    },
    {
      segments: [
        "Aが、Bとの間で代理の契約を締結した場合にも、34条の2の規定が準用される。",
      ],
      correct: true,
      reasons: [
        { text: "代理にも準用されるから", correct: true },
        { text: "代理は34条の2の対象外だから", correct: false },
        { text: "代理には37条だけが適用されるから", correct: false },
      ],
      explanation:
        "その通り(34条の3)。",
    },
    {
      segments: [
        "専任媒介契約の有効期間の更新は、依頼者の申出によりすることができるが、更新の時から3か月を超えることができない。",
      ],
      correct: true,
      reasons: [
        { text: "更新後も3か月が上限だから", correct: true },
        { text: "更新は自動でされるから", correct: false },
        { text: "更新後は上限がないから", correct: false },
      ],
      explanation:
        "その通り(34条の2第4項)。",
    },
    {
      segments: [
        "専任媒介契約において、AとBが、登録を証する書面をBに引き渡さない旨の特約をした場合、",
        "その特約は有効である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "この特約は無効だから", correct: true },
        { text: "当事者の合意があれば常に有効だから", correct: false },
        { text: "書面の引渡しは任意だから", correct: false },
      ],
      explanation:
        "誤り。登録を証する書面の引渡しに反する特約は無効です(34条の2第6項・10項)。",
    },
  ],
};
