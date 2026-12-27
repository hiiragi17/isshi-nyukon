import type { Question } from "@/types";

/** q277 弁済の提供の方法と受領遅滞の効果(○1つ) */
export const bensaiTeikyou: Question = {
  id: "q277",
  topicId: "q277",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #887)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2026-12-27 にかけて2回突き合わせた。verified: true にすることを伝えたうえでの hiiragi17 の「マージする」(別セッション経由。2026-12-27)を受けて verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q277",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "弁済の提供と受領遅滞",
  law: "民法492条・493条・413条・413条の2",
  scenario: "Aは、Bに、特定の物を引き渡す債務を負っている。次の記述を判定せよ。",
  lesson: [
    "弁済の提供をすると、その時から、債務を履行しないことによる責任を免れる。",
    "提供は、原則として現実にする。債権者があらかじめ受取りを拒むときなどは、準備をしたことを知らせて受け取るよう催告すれば足りる。",
    "受領遅滞中は、特定物は自己の財産と同じ注意で保存すれば足りる。増えた費用は債権者の負担。",
    "受取りを拒まれ、提供があった後に、双方に責任のない理由で履行できなくなったら、債権者の責任とみなす。",
  ],
  choices: [
    {
      segments: [
        "Bがあらかじめ受取りを拒んでいるときは、Aは、",
        "引渡しの準備をしたことを通知して受領の催告をすれば、弁済の提供となる。",
      ],
      correct: true,
      reasons: [
        {
          text: "受取りを拒まれているときは、通知と催告で足りるから",
          correct: true,
        },
        {
          text: "拒まれていても、必ず現物を持参しなければならないから",
          correct: false,
        },
        {
          text: "拒まれたときは、何もしなくても提供となるから",
          correct: false,
        },
      ],
      explanation:
        "その通り。口頭の提供で足ります(493条ただし書)。",
    },
    {
      segments: [
        "Bが受取りを拒んだため、Aが提供をした後は、",
        "Aは、引渡しまで、善良な管理者の注意で物を保存しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "提供の後は、自己の財産と同じ注意で足りるから",
          correct: true,
        },
        {
          text: "提供の後は、保存する義務が一切なくなるから",
          correct: false,
        },
        {
          text: "注意の程度は、受取りを拒まれても変わらないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。自己の財産に対するのと同一の注意で足ります(413条1項)。",
    },
    {
      segments: [
        "Bが受取りを拒んだことで、引渡しの費用が増えたときは、",
        "増えた分は、Aが負担する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "増えた費用は、債権者が負担するから",
          correct: true,
        },
        {
          text: "費用は、常にAとBが半分ずつ負担するから",
          correct: false,
        },
        {
          text: "増えた費用は、誰も請求できないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。増加額はBの負担です(413条2項)。",
    },
    {
      segments: [
        "Bが受取りを拒み、提供があった後に、双方に責任のない理由で引渡しができなくなったときは、",
        "その不能は、Aの責任によるものとみなされる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "この場合は、債権者Bの責任によるものとみなされるから",
          correct: true,
        },
        {
          text: "この場合は、誰の責任ともみなされないから",
          correct: false,
        },
        {
          text: "債務者は、どんな場合も不能の責任を負うから",
          correct: false,
        },
      ],
      explanation:
        "誤り。Bの責任によるものとみなします(413条の2第2項)。",
    },
  ],
};
