import type { Question } from "@/types";

/** q280 寄託の成立と保管・返還(○1つ) */
export const kitaku: Question = {
  id: "q280",
  topicId: "q280",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #891)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「Trueにしてレビュー通ったらマージして」(別セッション経由)で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q280",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "寄託",
  law: "民法657条・657条の2・659条・662条",
  scenario: "Aは、自分の荷物の保管をBに頼み、Bはこれを引き受けた。次の記述を判定せよ。",
  lesson: [
    "寄託は、物の保管を頼み、相手が承諾すれば成立する。",
    "寄託者は、受寄者が物を受け取るまで解除できる。それで受寄者が損害を受けたら、賠償を請求される。",
    "無報酬の受寄者は、書面による寄託を除き、物を受け取るまで解除できる。",
    "無報酬の受寄者の注意は、自分の財産と同じ程度でよい。",
    "返す時期を決めていても、寄託者はいつでも返還を請求できる。それで受寄者が損害を受けたら、賠償を請求される。",
  ],
  choices: [
    {
      segments: [
        "Bが無報酬で荷物を預かる場合、Bは、",
        "自己の財産に対するのと同一の注意をもって、荷物を保管する義務を負う。",
      ],
      correct: true,
      reasons: [
        {
          text: "無報酬の受寄者の注意は、自己の財産と同じ程度でよいから",
          correct: true,
        },
        {
          text: "無報酬でも、善良な管理者の注意が必要だから",
          correct: false,
        },
        {
          text: "無報酬の受寄者は、注意を払う義務がないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。報酬がない分、注意の程度は軽くなります(659条)。",
    },
    {
      segments: [
        "寄託の契約は、AがBに保管を頼み、Bが承諾した場合、",
        "まだ成立せず、荷物を実際に引き渡した時に成立する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "寄託は、委託と承諾だけで効力が生じるから",
          correct: true,
        },
        {
          text: "寄託は、書面を作った時に成立するから",
          correct: false,
        },
        {
          text: "寄託は、報酬を支払った時に成立するから",
          correct: false,
        },
      ],
      explanation:
        "誤り。合意だけで成立します(657条)。",
    },
    {
      segments: [
        "荷物を返す時期を定めたときは、Aは、",
        "その時期が来るまで返還を請求することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "時期を定めても、寄託者はいつでも返還を請求できるから",
          correct: true,
        },
        {
          text: "時期を定めたときは、Bの同意がある場合だけ請求できるから",
          correct: false,
        },
        {
          text: "寄託者は、時期の後にも返還を請求できないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。いつでも請求できます(662条1項)。",
    },
    {
      segments: [
        "書面によらない無報酬の寄託では、Bは、",
        "荷物を受け取る前であっても、契約を解除することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "書面によらない無報酬の受寄者は、受け取る前なら解除できるから",
          correct: true,
        },
        {
          text: "解除できるのは、有償の受寄者だけだから",
          correct: false,
        },
        {
          text: "解除には、裁判所の許可が必要だから",
          correct: false,
        },
      ],
      explanation:
        "誤り。受け取るまでは解除できます(657条の2第2項)。",
    },
  ],
};
