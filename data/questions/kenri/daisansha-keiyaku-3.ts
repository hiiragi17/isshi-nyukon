import type { Question } from "@/types";

/** q558 第三者のためにする契約(直接の請求と抗弁)(民法537条〜539条)。Issue #1196 */
export const daisanshaKeiyaku3: Question = {
  id: "q558",
  topicId: "q291",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q558 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "第三者のためにする契約(直接の請求と抗弁)",
  law: "民法537条〜539条",
  scenario:
    "AとBが、BがCに対してある給付をすることを約した場合に関して、次の記述を判定せよ。",
  lesson: [
    "第三者の権利。第三者は債務者に直接給付を請求でき、その権利は第三者が債務者に利益を受ける意思を表示した時に発生する(537条)。",
    "変更と抗弁。権利が発生した後は、当事者は変更も消滅もさせられない(538条1項)。債務者は、契約に基づく抗弁を第三者に主張できる(539条)。",
  ],
  choices: [
    {
      segments: [
        "Cは、Bに対して、直接に給付を請求する権利を有する。",
      ],
      correct: true,
      reasons: [
        { text: "第三者は直接請求できるから", correct: true },
        { text: "請求できるのは、Aだけだから", correct: false },
        { text: "Cは、契約の当事者ではないので請求できないから", correct: false },
      ],
      explanation:
        "その通り(537条1項)。",
    },
    {
      segments: [
        "Cの権利が発生する前であれば、AとBは、合意によって契約の内容を変更することができる。",
      ],
      correct: true,
      reasons: [
        { text: "変更できないのは、権利が発生した後だから", correct: true },
        { text: "契約は、成立の時から変更できないから", correct: false },
        { text: "変更には、Cの承諾がいつも必要だから", correct: false },
      ],
      explanation:
        "その通り(538条1項)。",
    },
    {
      segments: [
        "CがBに対して契約の利益を受ける意思を表示するには、",
        "あらかじめAの承諾を得なければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "意思の表示だけで権利が発生するから", correct: true },
        { text: "承諾が必要なのは、Bだから", correct: false },
        { text: "裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "誤り。Cが債務者Bに意思を表示した時に権利が発生します(537条3項)。",
    },
    {
      segments: [
        "BがAに対して同時履行の抗弁を主張できるときは、Bは、Cの請求に対しても、その抗弁を主張することができる。",
      ],
      correct: true,
      reasons: [
        { text: "契約に基づく抗弁は、第三者にも主張できるから", correct: true },
        { text: "抗弁は、Aにしか主張できないから", correct: false },
        { text: "Cは、契約の当事者ではないから影響を受けないから", correct: false },
      ],
      explanation:
        "その通り(539条・533条)。",
    },
  ],
};
