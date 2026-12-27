import type { Question } from "@/types";

/** q275 代理の顕名と代理行為の瑕疵(○1つ) */
export const dairiKoui: Question = {
  id: "q275",
  topicId: "q275",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #885)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2026-12-27 にかけて2回突き合わせた。verified: true にすることを伝えたうえでの hiiragi17 の「マージする」(別セッション経由。2026-12-27)を受けて verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q275",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "代理行為",
  law: "民法99条・100条・101条・102条",
  scenario: "Aは、Bに、自分の土地を売る代理権を与えた。Bは、Cとの間で、その土地の売買契約を結ぶ。次の記述を判定せよ。",
  lesson: [
    "代理人が、権限内で本人のためと示してした意思表示は、本人に直接効力が生じる。",
    "示さなかったときは、代理人自身のためとみなす。ただし、相手方が本人のためと知り、又は知ることができたときは、本人に効力が生じる。",
    "詐欺や知・不知などの事情は、原則として代理人を基準に決める。",
    "制限行為能力者が代理人としてした行為は、行為能力の制限では取り消せない。ただし、他の制限行為能力者の法定代理人としてした行為は別。",
  ],
  choices: [
    {
      segments: [
        "Bが、代理権の範囲内で、Aのためにすることを示してCと契約したときは、",
        "その効力は、Aに直接生じる。",
      ],
      correct: true,
      reasons: [
        {
          text: "権限内で顕名してした意思表示は、本人に直接効力が生じるから",
          correct: true,
        },
        {
          text: "効力は、いったんBに生じてからAに移るから",
          correct: false,
        },
        {
          text: "Aが後で追認するまで、効力は生じないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。これが代理の基本です(99条1項)。",
    },
    {
      segments: [
        "Bが、Aのためにすることを示さずに契約し、Cもそれを知ることができなかったときは、",
        "その契約の効力は、Aに直接生じる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "この場合は、B自身のためにした意思表示とみなされるから",
          correct: true,
        },
        {
          text: "この場合、契約は当然に無効となるから",
          correct: false,
        },
        {
          text: "効力が生じるかは、Aが自由に選べるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。Bが自分のためにしたものとみなされます(100条)。",
    },
    {
      segments: [
        "CがBをだまして契約させた場合、詐欺があったかどうかは、",
        "本人であるAを基準に決める。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "意思表示をした代理人を基準に決めるから",
          correct: true,
        },
        {
          text: "詐欺は、AとBの両方がだまされた場合だけ問題になるから",
          correct: false,
        },
        {
          text: "代理人がした契約は、詐欺を理由に取り消せないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。代理人Bを基準に決めます(101条1項)。",
    },
    {
      segments: [
        "Aが未成年者のBに代理を頼んだ場合、Aは、",
        "Bが未成年者であることを理由に、Bがした契約を取り消すことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "代理人の行為能力の制限を理由には、取り消せないから",
          correct: true,
        },
        {
          text: "取り消せるのは、相手方のCだけだから",
          correct: false,
        },
        {
          text: "未成年者は、そもそも代理人になれないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。代理人が制限行為能力者であることを理由には取り消せません(102条)。他の制限行為能力者の法定代理人としてした行為は別です。",
    },
  ],
};
