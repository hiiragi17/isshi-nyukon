import type { Question } from "@/types";

/** q563 相続人の不存在(法人化と特別縁故者)(民法951条・952条・958条の2)。Issue #1196 */
export const souzokuninFusonzai4: Question = {
  id: "q563",
  topicId: "q335",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q563 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "相続人の不存在(法人化と特別縁故者)",
  law: "民法951条・952条・958条の2",
  scenario:
    "相続人のあることが明らかでない場合に関して、次の記述を判定せよ。",
  lesson: [
    "相続財産法人と公告。相続財産は法人となり(951条)、清算人を選任したときは、相続人の権利主張の期間(6か月以上)を公告する(952条)。",
    "特別縁故者。相当と認めるとき、家庭裁判所は、請求によって清算後に残る財産を分与できる。請求は公告期間の満了後3か月以内(958条の2)。",
  ],
  choices: [
    {
      segments: [
        "相続人のあることが明らかでないときは、相続財産は、法人となる。",
      ],
      correct: true,
      reasons: [
        { text: "相続財産は法人とされるから", correct: true },
        { text: "相続財産は、直ちに国庫に帰属するから", correct: false },
        { text: "相続財産は、債権者の共有になるから", correct: false },
      ],
      explanation:
        "その通り(951条)。",
    },
    {
      segments: [
        "特別の縁故があった者が残った相続財産の分与を請求するには、",
        "相続人の権利主張の期間の満了後6か月以内にしなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "期間は満了後3か月以内だから", correct: true },
        { text: "期間の定めはないから", correct: false },
        { text: "期間の満了前にしなければならないから", correct: false },
      ],
      explanation:
        "誤り。満了後3か月以内です(958条の2第2項)。",
    },
    {
      segments: [
        "家庭裁判所が清算人を選任したときに公告する、相続人が権利を主張すべき期間は、",
        "3か月を下ることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "6か月を下ることができないから", correct: true },
        { text: "2か月を下ることができないから", correct: false },
        { text: "期間の下限はないから", correct: false },
      ],
      explanation:
        "誤り。6か月を下ることができません(952条2項)。",
    },
    {
      segments: [
        "被相続人の療養看護に努めた者がいる場合、家庭裁判所は、",
        "その者の請求がなくても、職権で残った相続財産を与えることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "分与には、本人の請求が必要だから", correct: true },
        { text: "分与は、認められていないから", correct: false },
        { text: "分与を請求できるのは、清算人だけだから", correct: false },
      ],
      explanation:
        "誤り。特別縁故者の請求によって与えます(958条の2第1項)。",
    },
  ],
};
