import type { Question } from "@/types";

/** q458 弁済(場所・充当・提供)(民法484条・489条・492条・493条)。Issue #1096 */
export const bensai3: Question = {
  id: "q458",
  topicId: "q79",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「一肢入魂の次の5問 q455〜q459 を進めてください。原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージしてください。子イシューは #1096 の下に作ってください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q458 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "弁済(場所・充当・提供)",
  law: "民法484条・489条・492条・493条",
  scenario:
    "弁済について、次の記述を判定せよ。",
  lesson: [
    "場所と充当。別段の意思表示がなければ、特定物の引渡しは債権発生時に物があった場所、その他の弁済は債権者の現在の住所でする(484条1項)。足りない給付は、費用、利息、元本の順に充当する(489条)。合意があればその順序(490条)。",
    "提供。弁済の提供の時から、不履行の責任を免れる(492条)。提供は現実にするのが原則。債権者があらかじめ受領を拒むときや、債権者の行為が必要なときは、準備をしたことを通知して受領を催告すれば足りる(493条)。",
  ],
  choices: [
    {
      segments: [
        "弁済をすべき場所について別段の意思表示がないときは、特定物の引渡し以外の弁済は、債権者の現在の住所においてしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "特定物の引渡し以外は、債権者の現在の住所でするから", correct: true },
        { text: "弁済は、いつも債務者の住所ですることになるから", correct: false },
        { text: "弁済の場所は、債権が発生した場所に決まるから", correct: false },
      ],
      explanation:
        "その通り(484条1項)。",
    },
    {
      segments: [
        "債務者は、弁済の提供の時から、債務を履行しないことによって生ずべき責任を免れる。",
      ],
      correct: true,
      reasons: [
        { text: "弁済の提供をすれば、不履行の責任を免れるから", correct: true },
        { text: "提供をしても、受け取られるまで責任は残るから", correct: false },
        { text: "弁済の提供をすれば、債務そのものが消えるから", correct: false },
      ],
      explanation:
        "その通り(492条)。",
    },
    {
      segments: [
        "充当の順序に合意がない場合、債務者が1個の債務について元本のほか利息及び費用を支払うべきときに、全部を消滅させるのに足りない給付は、費用、利息、元本の順に充当する。",
      ],
      correct: true,
      reasons: [
        { text: "合意がなければ、費用、利息、元本の順に充当するから", correct: true },
        { text: "足りない給付は、まず元本に充当されるから", correct: false },
        { text: "充当の順序は、いつも債権者が自由に決めるから", correct: false },
      ],
      explanation:
        "その通り(489条1項)。",
    },
    {
      segments: [
        "債権者があらかじめ弁済の受領を拒んでいる場合でも、債務者は、",
        "現実に弁済の提供をしなければ、提供をしたことにならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "受領を拒まれていれば、準備の通知と催告で足りるから", correct: true },
        { text: "受領を拒まれたら、債務は当然に消滅するから", correct: false },
        { text: "受領を拒まれたら、供託以外の方法がないから", correct: false },
      ],
      explanation:
        "誤り。通知と催告で足ります(493条ただし書)。",
    },
  ],
};
