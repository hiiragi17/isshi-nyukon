import type { Question } from "@/types";

/** q480 寄託(返還・保管の方法)(民法658条・662条・665条の2)。Issue #1096 */
export const kitaku3: Question = {
  id: "q480",
  topicId: "q280",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q480 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "寄託(返還・保管の方法)",
  law: "民法658条・662条・665条の2",
  scenario:
    "Aが荷物の保管をBに委託する寄託契約について、次の記述を判定せよ。",
  lesson: [
    "再寄託と返還請求。寄託物を第三者に保管させるには、寄託者の承諾か、やむを得ない事由が必要(658条2項)。返還時期を定めても寄託者はいつでも返還を請求でき、期限前の請求で受寄者が損害を受けたら賠償を請求できる(662条)。",
    "混合寄託。種類と品質が同じ物は、各寄託者の承諾があるときだけ混ぜて保管できる。寄託者は同じ数量の返還を請求でき、一部が滅失したら割合に応じた数量になる(665条の2)。",
  ],
  choices: [
    {
      segments: [
        "Bは、Aの承諾を得たとき、又はやむを得ない事由があるときでなければ、寄託物を第三者に保管させることができない。",
      ],
      correct: true,
      reasons: [
        { text: "再寄託には、承諾かやむを得ない事由が要るから", correct: true },
        { text: "受寄者は、いつでも自由に再寄託できるから", correct: false },
        { text: "再寄託は、どんな場合も禁止されているから", correct: false },
      ],
      explanation:
        "その通り(658条2項)。",
    },
    {
      segments: [
        "Aが返還の時期の前に返還を請求したことによりBが損害を受けた場合でも、Bは、",
        "Aに対してその賠償を請求することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "期限前の請求で損害を受ければ、賠償を請求できるから", correct: true },
        { text: "寄託者は、期限前には返還を請求できないから", correct: false },
        { text: "受寄者の損害は、常に受寄者が負担するから", correct: false },
      ],
      explanation:
        "誤り。請求できます(662条2項)。",
    },
    {
      segments: [
        "複数の者から種類及び品質が同じ物の寄託を受けたBは、",
        "各寄託者の承諾がなくても、それらを混合して保管することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "混合して保管するには、各寄託者の承諾が要るから", correct: true },
        { text: "同じ種類の物でも、混合は一切許されないから", correct: false },
        { text: "混合できるのは、金銭の寄託だけだから", correct: false },
      ],
      explanation:
        "誤り。承諾が必要です(665条の2第1項)。",
    },
    {
      segments: [
        "混合して保管された寄託物の一部が滅失した場合、寄託者は、",
        "寄託した物と同じ数量の全部の返還を請求することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "滅失した場合は、割合に応じた数量になるから", correct: true },
        { text: "滅失した場合は、何も請求できなくなるから", correct: false },
        { text: "返還できるのは、先に請求した寄託者だけだから", correct: false },
      ],
      explanation:
        "誤り。割合に応じた数量です(665条の2第3項)。",
    },
  ],
};
