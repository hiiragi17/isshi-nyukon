import type { Question } from "@/types";

/** q562 占有者の果実と損害賠償(善意と悪意)(民法189条・190条・191条)。Issue #1196 */
export const senyuuKajitsu4: Question = {
  id: "q562",
  topicId: "q331",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q562 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "占有者の果実と損害賠償(善意と悪意)",
  law: "民法189条・190条・191条",
  scenario:
    "他人の物を占有する者と、その物の回復者との関係に関して、次の記述を判定せよ。",
  lesson: [
    "果実。善意の占有者は果実を取得する。本権の訴えで敗訴したときは、訴えの提起の時から悪意とみなす(189条)。悪意の占有者は果実を返し、消費したり過失で傷つけたり取り損ねた果実の代価を償還する(190条1項)。",
    "滅失・損傷。責めに帰すべき事由があると、悪意の占有者は全部、善意の占有者は現存利益の限度で賠償する。ただし所有の意思のない占有者は善意でも全部(191条)。",
  ],
  choices: [
    {
      segments: [
        "善意の占有者は、占有物から生ずる果実を取得する。",
      ],
      correct: true,
      reasons: [
        { text: "善意の占有者は果実を取得するから", correct: true },
        { text: "果実は、常に回復者のものだから", correct: false },
        { text: "果実は、国庫に帰属するから", correct: false },
      ],
      explanation:
        "その通り(189条1項)。",
    },
    {
      segments: [
        "善意の占有者が本権の訴えで敗訴したときは、",
        "敗訴の判決が確定した時から、悪意の占有者とみなされる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "訴えの提起の時から悪意とみなされるから", correct: true },
        { text: "敗訴しても、善意のままだから", correct: false },
        { text: "占有を始めた時から悪意とみなされるから", correct: false },
      ],
      explanation:
        "誤り。訴えの提起の時からです(189条2項)。",
    },
    {
      segments: [
        "所有の意思のない占有者は、善意で、責めに帰すべき事由により占有物を滅失させた場合でも、",
        "現に利益を受けている限度で賠償すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "所有の意思がなければ、全部を賠償するから", correct: true },
        { text: "善意なら、賠償は一切不要だから", correct: false },
        { text: "賠償するのは、悪意の場合だけだから", correct: false },
      ],
      explanation:
        "誤り。所有の意思のない占有者は、善意でも全部の賠償をします(191条ただし書)。",
    },
    {
      segments: [
        "悪意の占有者は、果実を返還しなければならないが、",
        "過失で損傷した果実の代価を償還する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "過失で損傷した果実の代価も償還するから", correct: true },
        { text: "果実そのものを返す義務がないから", correct: false },
        { text: "代価の償還は、善意の占有者だけがするから", correct: false },
      ],
      explanation:
        "誤り。過失によって損傷した果実の代価も償還します(190条1項)。",
    },
  ],
};
