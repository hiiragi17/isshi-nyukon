import type { Question } from "@/types";

/** q498 弁済による代位(一部代位と複数の第三取得者)(民法501条・502条・503条)。Issue #1096 */
export const benzaiDaii3: Question = {
  id: "q498",
  topicId: "q292",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q498 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "弁済による代位(一部代位と複数の第三取得者)",
  law: "民法501条・502条・503条",
  scenario:
    "債務者Bの債権者Aに対し、第三者Cが弁済をして代位した場合などについて、次の記述を判定せよ。",
  lesson: [
    "第三取得者どうしの代位。第三取得者の一人は、各財産の価格に応じて、他の第三取得者に対して代位する(501条3項2号)。",
    "一部の代位弁済。債権者の権利は、担保の売却代金などについて代位者に優先する(502条3項)。解除は債権者だけができる(502条4項)。債権者は証書に代位を記入し、担保物の保存を監督させる(503条2項)。",
  ],
  choices: [
    {
      segments: [
        "債権の一部について代位弁済があった場合、債権者が行使する権利は、担保の目的となっている財産の売却代金について、代位者が行使する権利に優先する。",
      ],
      correct: true,
      reasons: [
        { text: "一部代位では、債権者が優先するから", correct: true },
        { text: "代位者が、常に債権者より優先するから", correct: false },
        { text: "売却代金は、頭割りで分けるから", correct: false },
      ],
      explanation:
        "その通り(502条3項)。",
    },
    {
      segments: [
        "債権の一部について代位弁済があった場合、債権者は、債権に関する証書にその代位を記入し、かつ、自己の占有する担保物の保存を代位者に監督させなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "一部代位では、記入と監督が必要だから", correct: true },
        { text: "証書と担保物を、全部代位者に渡すから", correct: false },
        { text: "一部代位では、債権者は何もしなくてよいから", correct: false },
      ],
      explanation:
        "その通り(503条2項)。",
    },
    {
      segments: [
        "担保の目的となっている財産の第三取得者が複数いる場合、その一人は、各財産の価格に応じて、他の第三取得者に対して債権者に代位する。",
      ],
      correct: true,
      reasons: [
        { text: "第三取得者どうしは、財産の価格に応じるから", correct: true },
        { text: "第三取得者どうしは、頭数で代位するから", correct: false },
        { text: "第三取得者は、他の第三取得者に代位できないから", correct: false },
      ],
      explanation:
        "その通り(501条3項2号)。",
    },
    {
      segments: [
        "債権の一部について代位弁済があった場合、債務の不履行による契約の解除は、",
        "代位者も単独ですることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "解除ができるのは、債権者だけだから", correct: true },
        { text: "代位者は、弁済した割合だけ解除できるから", correct: false },
        { text: "解除は、債権者と代位者が共同でするから", correct: false },
      ],
      explanation:
        "誤り。債権者だけができます(502条4項)。",
    },
  ],
};
