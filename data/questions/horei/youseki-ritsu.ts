import type { Question } from "@/types";

/** q309 容積率の制限と延べ面積の算定(○1つ) */
export const yousekiRitsu: Question = {
  id: "q309",
  topicId: "q10",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #925)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにしていい」で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q309",
  },
  lawVersion: {
    revisionId: "325AC0000000201_20260401_507AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "法令上の制限",
  topic: "容積率",
  law: "建築基準法52条",
  scenario: "建築物の容積率に関する次の記述を、建築基準法の原則に基づいて判定せよ。",
  lesson: [
    "前面道路の幅員が12m未満のときは、幅員に法定の数値を乗じた値以下という制限も受ける。",
    "前面道路が2以上あるときは、幅員が最大のもので計算する。",
    "敷地が制限の異なる地域にわたるときは、面積の割合で按分して合計する。",
    "共同住宅の共用の廊下・階段の床面積は、延べ面積に算入しない。",
  ],
  choices: [
    {
      segments: [
        "建築物の敷地が、容積率の限度の異なる2つの地域にわたる場合、容積率は、各地域の限度にその地域内の敷地の面積の割合を乗じて得たものの",
        "合計以下でなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "地域ごとの限度に面積の割合を乗じて、合計するから",
          correct: true,
        },
        {
          text: "敷地の過半を占める地域の限度が、全体に適用されるから",
          correct: false,
        },
        {
          text: "厳しいほうの限度が、全体に適用されるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(52条7項)。",
    },
    {
      segments: [
        "前面道路が2つある敷地では、前面道路の幅員による容積率の制限は、",
        "幅員の小さいほうの道路を基準にする。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "前面道路が2以上あるときは、幅員の最大のものを基準にするから",
          correct: true,
        },
        {
          text: "安全のため、幅員の最小のものを基準にするから",
          correct: false,
        },
        {
          text: "2つの道路の幅員の平均を基準にするから",
          correct: false,
        },
      ],
      explanation:
        "誤り。幅員の最大のものが基準です(52条2項)。",
    },
    {
      segments: [
        "前面道路の幅員が12メートル以上である場合にも、",
        "その幅員に法定の数値を乗じたものを超えてはならないという制限を受ける。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "幅員による制限は、前面道路が12m未満の場合のものだから",
          correct: true,
        },
        {
          text: "幅員による制限は、どの幅の道路でも受けるから",
          correct: false,
        },
        {
          text: "幅員による制限は、道路が4m未満の場合だけのものだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。この制限は12m未満の場合です(52条2項)。",
    },
    {
      segments: [
        "共同住宅の共用の廊下又は階段の用に供する部分の床面積は、",
        "容積率の算定の基礎となる延べ面積に算入する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "共同住宅の共用の廊下・階段の床面積は、算入しないから",
          correct: true,
        },
        {
          text: "建築物の床面積は、すべて算入するから",
          correct: false,
        },
        {
          text: "算入しないのは、共用の廊下・階段の3分の1までだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。算入しません(52条6項2号)。",
    },
  ],
};
