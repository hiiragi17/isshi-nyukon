import type { Question } from "@/types";

/** q278 相殺の方法と時効・差押え(○3つ) */
export const sousai: Question = {
  id: "q278",
  topicId: "q278",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #888)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2026-12-27 にかけて2回突き合わせた。verified: true にすることを伝えたうえでの hiiragi17 の「マージする」(別セッション経由。2026-12-27)を受けて verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q278",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "相殺",
  law: "民法505条・506条・508条・511条",
  scenario: "AとBは、互いに金銭債権を持っている。次の記述を判定せよ。",
  lesson: [
    "同じ種類の目的の債務を互いに持ち、双方が弁済期なら、原則として対当額で相殺できる。性質が許さないときは別。",
    "相殺は相手への意思表示でする。条件や期限は付けられない。効力は、相殺できる状態になった時にさかのぼる。",
    "時効で消えた債権も、消える前に相殺できる状態だったなら、相殺に使える。",
    "差押え後に取得した債権では、原則として差押債権者に対抗できない。ただし、差押え後に取得した債権でも、差押え前の原因で生じたものなら対抗できる(差押え後に他人の債権を取得したときは別)。",
  ],
  choices: [
    {
      segments: [
        "相殺の意思表示には、",
        "条件や期限を付けることができない。",
      ],
      correct: true,
      reasons: [
        {
          text: "相殺の意思表示には、条件も期限も付けられないから",
          correct: true,
        },
        {
          text: "条件は付けられないが、期限は付けられるから",
          correct: false,
        },
        {
          text: "相手が同意すれば、自由に付けられるのが原則だから",
          correct: false,
        },
      ],
      explanation:
        "その通り(506条1項)。",
    },
    {
      segments: [
        "相殺の効力は、",
        "相殺の意思表示が相手に届いた時から、将来に向かって生じる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "相殺できる状態になった時にさかのぼって生じるから",
          correct: true,
        },
        {
          text: "効力は、裁判所が認めた時に生じるから",
          correct: false,
        },
        {
          text: "効力は、相手が承諾した時に生じるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。相殺できる状態の時にさかのぼります(506条2項)。",
    },
    {
      segments: [
        "Aの債権が時効で消滅しても、消滅する前にBの債権と相殺できる状態になっていたときは、",
        "Aは、相殺をすることができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "時効の前に相殺できる状態だった期待は、守られるから",
          correct: true,
        },
        {
          text: "時効で消えた債権は、どんな場合も使えないから",
          correct: false,
        },
        {
          text: "時効で消えた債権の相殺には、Bの承諾が必要だから",
          correct: false,
        },
      ],
      explanation:
        "その通り(508条)。",
    },
    {
      segments: [
        "BのAに対する債権が差し押さえられた場合、Aは、",
        "差押えの前に取得したBに対する債権による相殺を、差押債権者に対抗することができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "差押え前に取得した債権による相殺は、対抗できるから",
          correct: true,
        },
        {
          text: "差押えがあると、相殺は一切できなくなるから",
          correct: false,
        },
        {
          text: "対抗できるのは、弁済期が先に来る場合だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り。第三債務者の期待が守られます(511条1項)。",
    },
  ],
};
