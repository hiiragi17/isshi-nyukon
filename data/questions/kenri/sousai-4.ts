import type { Question } from "@/types";

/** q524 相殺(禁止と充当)(民法505条・509条・512条・512条の2)。Issue #1096 */
export const sousai4: Question = {
  id: "q524",
  topicId: "q278",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q524 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "相殺(禁止と充当)",
  law: "民法505条・509条・512条・512条の2",
  scenario:
    "AがBに対する債権を自働債権として相殺をする場合などについて、次の記述を判定せよ。",
  lesson: [
    "相殺できない場合。債務の性質が許さないときは相殺できない(505条1項)。人の生命や身体の侵害による損害賠償の債務者は、債権者がその債権を他人から譲り受けた場合を除き、相殺で対抗できない(509条)。",
    "順序。合意がなければ、相殺に適するようになった順に消える(512条1項)。一個の債権で数個の給付をすべきものがある場合も準用する(512条の2)。",
  ],
  choices: [
    {
      segments: [
        "双方の債務が弁済期にあっても、債務の性質が相殺を許さないときは、相殺によって債務を免れることはできない。",
      ],
      correct: true,
      reasons: [
        { text: "性質上、相殺できない債務があるから", correct: true },
        { text: "弁済期にあれば、どんな債務も相殺できるから", correct: false },
        { text: "相殺には、相手の同意が必要だから", correct: false },
      ],
      explanation:
        "その通り(505条1項ただし書)。",
    },
    {
      segments: [
        "複数の債権と債務があり、当事者に別段の合意がないときは、相殺に適するようになった時期の順序に従って、対当額で消滅する。",
      ],
      correct: true,
      reasons: [
        { text: "相殺適状の順に消滅するから", correct: true },
        { text: "金額の大きい順に消滅するから", correct: false },
        { text: "債務者が自由に順序を決めるから", correct: false },
      ],
      explanation:
        "その通り(512条1項)。",
    },
    {
      segments: [
        "人の身体の侵害による損害賠償の債務を負うAは、その債権を他人から譲り受けたのではないBに対し、相殺をもって対抗することができない。",
      ],
      correct: true,
      reasons: [
        { text: "身体侵害の賠償債務は、相殺で対抗できないから", correct: true },
        { text: "身体侵害の債務でも、自由に相殺できるから", correct: false },
        { text: "相殺できないのは、悪意の不法行為の場合だけだから", correct: false },
      ],
      explanation:
        "その通り(509条2号)。",
    },
    {
      segments: [
        "債権者が債務者に対して有する債権に、一個の債権の弁済として数個の給付をすべきものがある場合には、",
        "相殺の充当に関する規定は準用されず、相殺することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "数個の給付にも、充当の規定が準用されるから", correct: true },
        { text: "数個の給付の債権は、相殺の対象外だから", correct: false },
        { text: "相殺は、全額一括でしか認められないから", correct: false },
      ],
      explanation:
        "誤り。準用されます(512条の2)。",
    },
  ],
};
