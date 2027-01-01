import type { Question } from "@/types";

/** q737 占有者の果実と責任(民法189条〜191条・196条)。Issue #1408 */
export const senyuuKajitsu5: Question = {
  id: "q737",
  topicId: "q331",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「続けてください」(2027-01-01。q730 以降の20問を続けるかの問いへの返事)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q737 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "占有者の果実と責任",
  law: "民法189条〜191条・196条",
  scenario:
    "Aが、所有者Bの甲土地を占有していた場合に関して判定せよ。",
  lesson: [
    "善意の占有者は果実を取得する(189条1項)。滅失や損傷の責任は、悪意なら全部、善意で所有の意思があれば現に利益を受ける限度(191条)。",
  ],
  choices: [
    {
      segments: [
        "善意の占有者Aが本権の訴えで敗訴したときは、その訴えの提起の時から悪意の占有者とみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "訴え提起の時にさかのぼるから", correct: true },
        { text: "判決の確定時からだから", correct: false },
        { text: "善意の占有者は悪意にならないから", correct: false },
      ],
      explanation:
        "敗訴すると、訴えの提起の時から悪意とみなされます。根拠: 189条2項",
    },
    {
      segments: [
        "強迫によって占有をしているAは、",
        "収取した果実を返還する義務を負わない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "強迫による占有には悪意の占有の規定が準用されるから", correct: true },
        { text: "占有していれば果実を取得できるから", correct: false },
        { text: "善意ならば返さなくてよいから", correct: false },
      ],
      explanation:
        "暴行・強迫・隠匿による占有者は、悪意の占有者と同じ扱いです。根拠: 190条2項",
    },
    {
      segments: [
        "Aが甲土地の上の物を責めに帰すべき事由で滅失させた場合、Aが善意でも所有の意思がなければ、",
        "現に利益を受けている限度で賠償すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "所有の意思がなければ全部を賠償するから", correct: true },
        { text: "善意なら一律に利益の限度だから", correct: false },
        { text: "賠償の義務はないから", correct: false },
      ],
      explanation:
        "所有の意思がない占有者は、善意でも全部を賠償します。根拠: 191条ただし書",
    },
    {
      segments: [
        "悪意の占有者Aは、",
        "既に消費した果実の代価を償還する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "消費した果実の代価も償還するから", correct: true },
        { text: "現存する果実だけ返せば足りるから", correct: false },
        { text: "善意と同じく果実を取得するから", correct: false },
      ],
      explanation:
        "悪意の占有者は、消費した果実の代価も償還します。根拠: 190条1項",
    },
  ],
};
