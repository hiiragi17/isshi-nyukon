import type { Question } from "@/types";

/** q496 連帯債権(民法432条・434条・435条・435条の2)。Issue #1096 */
export const bunkatsuFukabun3: Question = {
  id: "q496",
  topicId: "q339",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q496 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "連帯債権",
  law: "民法432条・434条・435条・435条の2",
  scenario:
    "A・B・Cが、Dに対し、法令の規定又は当事者の意思表示により、性質上可分な金銭債権を連帯して有している。次の記述を判定せよ。",
  lesson: [
    "連帯債権の基本。各債権者は、全ての債権者のために請求でき、債務者は各債権者に履行できる(432条)。債務者が相殺を援用すると、他の債権者にも効力が及ぶ(434条)。",
    "混同と相対効。債権者の一人と債務者に混同があれば、弁済したものとみなす(435条)。その他の一人に生じた事由は、原則として他に効力を生じない(435条の2)。",
  ],
  choices: [
    {
      segments: [
        "Aは、全ての債権者のために、Dに対し、債権の全部の履行を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "各債権者は、全員のために全部を請求できるから", correct: true },
        { text: "Aは、自分の持分だけしか請求できないから", correct: false },
        { text: "請求は、債権者全員が共同でしなければならないから", correct: false },
      ],
      explanation:
        "その通り(432条)。",
    },
    {
      segments: [
        "DがAに対して反対債権を有し、相殺を援用したときは、その相殺は、BとCに対しても効力を生ずる。",
      ],
      correct: true,
      reasons: [
        { text: "相殺の援用は、他の連帯債権者にも効力があるから", correct: true },
        { text: "相殺は、相手となったAにだけ効力があるから", correct: false },
        { text: "連帯債権では、相殺は一切できないから", correct: false },
      ],
      explanation:
        "その通り(434条)。",
    },
    {
      segments: [
        "AとDとの間に混同があったときは、Dは、弁済をしたものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "混同があれば、弁済とみなされるから", correct: true },
        { text: "混同は、Aの持分だけを消すから", correct: false },
        { text: "混同があっても、何の効力も生じないから", correct: false },
      ],
      explanation:
        "その通り(435条)。",
    },
    {
      segments: [
        "別段の意思表示がないときでも、連帯債権者の1人であるAについて生じた事由は、",
        "原則として、BとCにも効力を生ずる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "法律が定めるもののほかは、他に効力が及ばないから", correct: true },
        { text: "連帯債権では、全ての事由が全員に及ぶから", correct: false },
        { text: "事由の効力は、債務者が自由に決めるから", correct: false },
      ],
      explanation:
        "誤り。原則は及びません(435条の2)。",
    },
  ],
};
