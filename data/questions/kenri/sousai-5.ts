import type { Question } from "@/types";

/** q667 相殺(民法505条・506条・509条・511条)。Issue #1302 */
export const sousai5: Question = {
  id: "q667",
  topicId: "q278",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q667 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "相殺",
  law: "民法505条・506条・509条・511条",
  scenario:
    "AはBに債権を持ち、BもAに債権を持っている。相殺に関して判定せよ。",
  lesson: [
    "相殺の方法。双方の債務が弁済期にあり性質が許せば、相手への意思表示で対当額が消える。効力は相殺適状の時にさかのぼる(505条・506条)。",
    "禁止。悪意の不法行為や生命身体の侵害による損害賠償の債務者は、原則として相殺を対抗できない。差押え後に取得した債権も原則不可(509条・511条)。",
  ],
  choices: [
    {
      segments: [
        "AとBの債務が弁済期にあり同種の目的を持つとき、Aは、Bに対する意思表示によって、対当額で相殺することができる。",
      ],
      correct: true,
      reasons: [
        { text: "相殺適状なら一方の意思表示で相殺できるから", correct: true },
        { text: "双方の合意が必要だから", correct: false },
        { text: "裁判でしか相殺できないから", correct: false },
      ],
      explanation:
        "相殺は、一方の意思表示でできます。根拠: 505条1項・506条1項",
    },
    {
      segments: [
        "相殺の意思表示がされた場合、その効力は、",
        "意思表示が相手方に到達した時から、将来に向かって生じる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相殺適状になった時にさかのぼるから", correct: true },
        { text: "意思表示を発した時に生じるから", correct: false },
        { text: "裁判所の認定時に生じるから", correct: false },
      ],
      explanation:
        "相殺の効力は、相殺できる状態になった時にさかのぼります。根拠: 506条2項",
    },
    {
      segments: [
        "Aが、Bの身体を傷つけたことによる損害賠償の債務を負う場合(Bがその債権を他人から譲り受けていないとする)、",
        "Aは、Bに対する自分の債権で相殺して、Bに対抗することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "身体の侵害の損害賠償債務は相殺で対抗できないから", correct: true },
        { text: "悪意がなければ相殺できるから", correct: false },
        { text: "金銭債権同士なら必ず相殺できるから", correct: false },
      ],
      explanation:
        "身体の侵害の賠償は、加害者から相殺できません。根拠: 509条2号",
    },
    {
      segments: [
        "Bの債権をBの債権者が差し押さえた後に、Aが差押えより後の原因で取得した債権について、",
        "Aは、相殺をもって差押債権者に対抗することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "差押え後の原因で取得した債権では対抗できないから", correct: true },
        { text: "取得の時期は相殺に影響しないから", correct: false },
        { text: "差押え後でも通知すれば対抗できるから", correct: false },
      ],
      explanation:
        "差押え後の原因で取得した債権では、対抗できません。根拠: 511条1項",
    },
  ],
};
