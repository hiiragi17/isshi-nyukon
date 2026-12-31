import type { Question } from "@/types";

/** q545 消費貸借(解除の損害・価額償還)(民法587条の2・590条〜592条)。Issue #1096 */
export const shouhiTaishaku4: Question = {
  id: "q545",
  topicId: "q236",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q545 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "消費貸借(解除の損害・価額償還)",
  law: "民法587条の2・590条〜592条",
  scenario:
    "AがBに金銭その他の物を貸す場合について、次の記述を判定せよ。",
  lesson: [
    "書面でする消費貸借。借主は、受け取るまで解除できる。貸主が解除で損害を受けたときは、賠償を請求できる(587条の2第2項)。無利息の場合は、贈与の規定を準用(590条1項)。",
    "返還。返還時期の定めがないときは、貸主は相当の期間を定めて催告できる(591条1項)。同じ物で返せなくなったときは、その時の価額を償還する(402条2項の場合を除く。592条)。",
  ],
  choices: [
    {
      segments: [
        "書面でする消費貸借の借主Bが、金銭を受け取る前に契約を解除した場合、Aは、その解除によって損害を受けたときは、Bに対し、賠償を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "解除で生じた損害は請求できるから", correct: true },
        { text: "解除は自由だから賠償はないから", correct: false },
        { text: "借主は解除できないから", correct: false },
      ],
      explanation:
        "その通り(587条の2第2項)。",
    },
    {
      segments: [
        "Bが、貸主から受け取った物と種類、品質及び数量の同じ物をもって返還をすることができなくなったときは、原則として、その時における物の価額を償還しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "返せない物は価額で償還するから", correct: true },
        { text: "返還義務が消滅するから", correct: false },
        { text: "貸した時の価額を償還するから", correct: false },
      ],
      explanation:
        "その通り(592条)。",
    },
    {
      segments: [
        "利息の特約のない消費貸借では、Aは、目的物を消費貸借の目的として特定した時の状態で引き渡すことを約したものと推定される。",
      ],
      correct: true,
      reasons: [
        { text: "無利息の消費貸借には贈与の規定が準用されるから", correct: true },
        { text: "常に新品を引き渡すから", correct: false },
        { text: "借主が自由に状態を選べるから", correct: false },
      ],
      explanation:
        "その通り(590条1項・551条1項)。",
    },
    {
      segments: [
        "返還の時期を定めなかった場合、Aは、",
        "催告をしないで、直ちに返還を求めることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相当の期間を定めた催告が必要だから", correct: true },
        { text: "貸した物は、いつでも返させられるから", correct: false },
        { text: "借主が返すまで請求できないから", correct: false },
      ],
      explanation:
        "誤り。相当の期間を定めて返還の催告をします(591条1項)。",
    },
  ],
};
