import type { Question } from "@/types";

/** q608 クーリングオフと申込み・契約の場所の組合せ(宅建業法37条の2)。Issue #1196 */
export const coolingOffHyoushiki4: Question = {
  id: "q608",
  topicId: "q78",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q608 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "クーリングオフと申込み・契約の場所の組合せ",
  law: "宅建業法37条の2",
  scenario:
    "宅建業者Aが自ら売主となる宅地の売買で、宅建業者でないBが申込みや契約をする場所に関して、次の記述を判定せよ。",
  lesson: [
    "基準。事務所等で買受けの申込みをし、事務所等以外で契約した買主は対象から除かれる(37条の2第1項)。申込みの場所が基準になる。",
    "逆の場合。事務所等以外で申込みをし、事務所で契約しても、撤回や解除ができる場合がある。",
  ],
  choices: [
    {
      segments: [
        "Bが喫茶店で買受けの申込みをし、Aの事務所で契約を締結した場合、他の要件を満たせば、Bは契約を解除することができる。",
      ],
      correct: true,
      reasons: [
        { text: "申込みが事務所等以外だから", correct: true },
        { text: "契約が事務所だからできないから", correct: false },
        { text: "喫茶店は事務所等だから", correct: false },
      ],
      explanation:
        "その通り(37条の2第1項)。",
    },
    {
      segments: [
        "BがAの事務所で買受けの申込みをし、喫茶店で契約を締結した場合、",
        "Bは、喫茶店で契約したので、クーリングオフをすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "申込みの場所が事務所なら除かれるから", correct: true },
        { text: "契約の場所が基準だから", correct: false },
        { text: "常にできるから", correct: false },
      ],
      explanation:
        "誤り。事務所等で申込みをした買主は除かれます(37条の2第1項)。",
    },
    {
      segments: [
        "クーリングオフができる場合の撤回や解除は、",
        "書面によらず、口頭でもすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "書面によることが必要だから", correct: true },
        { text: "電話でもよいから", correct: false },
        { text: "相手が認めれば口頭でよいから", correct: false },
      ],
      explanation:
        "誤り。書面により行います(37条の2第1項)。",
    },
    {
      segments: [
        "Aから撤回の方法などを書面で告げられた日から起算して8日を経過しても、",
        "Bが引渡しを受けていなければ、いつまでも解除することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "書面の告知から8日経過で解除できなくなるから", correct: true },
        { text: "引渡しまではいつでもできるから", correct: false },
        { text: "代金支払まではできるから", correct: false },
      ],
      explanation:
        "誤り。書面で告げられた日から起算して8日を経過すると解除できません(37条の2第1項1号・施行規則16条の6)。",
    },
  ],
};
