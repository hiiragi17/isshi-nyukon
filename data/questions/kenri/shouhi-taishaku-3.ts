import type { Question } from "@/types";

/** q470 消費貸借(準消費貸借・利息・不適合)(民法587条の2・588条・589条・590条)。Issue #1096 */
export const shouhiTaishaku3: Question = {
  id: "q470",
  topicId: "q236",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の5問 q470〜q474 も進めますか？」への返事。本人の言葉「いっし進めて」、依頼文「q470〜q474 を追加し、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。子イシューは #1096 の下に作ってください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q470 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "消費貸借(準消費貸借・利息・不適合)",
  law: "民法587条の2・588条・589条・590条",
  scenario:
    "消費貸借について、次の記述を判定せよ。貸主をA、借主をBとする。",
  lesson: [
    "成立。金銭などを給付する義務を負う者がいる場合に、当事者がそれを消費貸借の目的と約束すれば、消費貸借が成立したとみなす(588条)。内容を記録した電磁的記録でした消費貸借は、書面でしたものとみなす(587条の2第4項)。",
    "利息と不適合。利息は特約がなければ請求できない(589条1項)。渡された物が種類・品質で契約内容に合わないときは、利息の特約があってもなくても、借主はその物の価額を返せる(590条2項)。",
  ],
  choices: [
    {
      segments: [
        "金銭を給付する義務を負うBがいる場合に、AとBがその金銭を消費貸借の目的とすることを約したときは、消費貸借は、これによって成立したものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "既にある給付義務を、消費貸借の目的にできるから", correct: true },
        { text: "消費貸借は、改めて金銭を渡さないと一切成立しないから", correct: false },
        { text: "成立させるには、裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "その通り(588条)。",
    },
    {
      segments: [
        "利息の特約をしていない場合でも、AはBに対して、",
        "当然に利息を請求することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "利息は、特約がなければ請求できないから", correct: true },
        { text: "消費貸借では、利息を取ることが一切できないから", correct: false },
        { text: "利息は、返還の時期を定めた場合にだけ請求できるから", correct: false },
      ],
      explanation:
        "誤り。特約が必要です(589条1項)。",
    },
    {
      segments: [
        "消費貸借の内容が電磁的記録で記録された場合、その消費貸借は、",
        "書面でする消費貸借とは扱われない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "電磁的記録による消費貸借は、書面によるものとみなすから", correct: true },
        { text: "電磁的記録でした消費貸借は、無効になるから", correct: false },
        { text: "書面と扱うには、公正証書にする必要があるから", correct: false },
      ],
      explanation:
        "誤り。書面とみなします(587条の2第4項)。",
    },
    {
      segments: [
        "利息の特約がある場合において、Aから引き渡された物が品質に関して契約の内容に適合しないときは、Bは、",
        "その物の価額を返還することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "利息の特約の有無にかかわらず、価額で返せるから", correct: true },
        { text: "利息を払う借主は、必ず完全な物を返すことになるから", correct: false },
        { text: "不適合な物を受け取った借主は、返還の義務を負わないから", correct: false },
      ],
      explanation:
        "誤り。返せます(590条2項)。",
    },
  ],
};
