import type { Question } from "@/types";

/** q585 事務管理の方法・費用と不法原因給付(民法697条・702条・705条・708条)。Issue #1196 */
export const futouRitoku5: Question = {
  id: "q585",
  topicId: "q143",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q585 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "事務管理の方法・費用と不法原因給付",
  law: "民法697条・702条・705条・708条",
  scenario:
    "事務管理と不当利得に関して、次の記述を判定せよ。",
  lesson: [
    "事務管理。管理者は、最も本人の利益に合う方法で管理する(697条1項)。本人のための有益な費用は償還を請求できる(702条1項)。本人の意思に反するときは、現存利益の限度(702条3項)。",
    "不当利得。債務がないと知って弁済した者は返還を請求できない(705条)。不法な原因で給付した者も同じ。ただし不法な原因が受益者だけにあるときは別(708条)。",
  ],
  choices: [
    {
      segments: [
        "管理者は、その事務の性質に従い、最も本人の利益に適合する方法によって事務管理をしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "本人の利益に最も合う方法が義務だから", correct: true },
        { text: "管理者に都合のよい方法でよいから", correct: false },
        { text: "本人の指示がなければ何もできないから", correct: false },
      ],
      explanation:
        "その通り(697条1項)。",
    },
    {
      segments: [
        "管理者が本人の意思に反して事務管理をしたときでも、本人に対し、",
        "支出した有益な費用の全額の償還を請求することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "現存利益の限度に限られるから", correct: true },
        { text: "償還は一切請求できないから", correct: false },
        { text: "利息まで請求できるから", correct: false },
      ],
      explanation:
        "誤り。本人の意思に反するときは、現に利益を受けている限度だけです(702条3項)。",
    },
    {
      segments: [
        "不法な原因のために給付をした者は、その不法な原因が受益者についてのみ存したときは、給付したものの返還を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "不法が受益者だけにあるときは例外だから", correct: true },
        { text: "不法原因給付は常に返還できないから", correct: false },
        { text: "受益者だけの不法でも返還できないから", correct: false },
      ],
      explanation:
        "その通り(708条ただし書)。",
    },
    {
      segments: [
        "債務の弁済として給付をした者は、その時において債務の存在しないことを知っていたときは、給付したものの返還を請求することができない。",
      ],
      correct: true,
      reasons: [
        { text: "知っていた者は保護されないから", correct: true },
        { text: "知っていても返還できるから", correct: false },
        { text: "利息を付けて返還できるから", correct: false },
      ],
      explanation:
        "その通り(705条)。",
    },
  ],
};
