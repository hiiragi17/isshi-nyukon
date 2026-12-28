import type { Question } from "@/types";

/** q343 消費貸借の効力と返還(民法587条の2・590条・591条)。Issue #848 */
export const shouhiTaishaku2: Question = {
  id: "q343",
  topicId: "q236",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「true にして、レビュー通過後にマージして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q343 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "消費貸借の効力と返還",
  law: "民法587条の2・590条・591条",
  scenario:
    "Aは、Bに金銭や物を貸す消費貸借をする。",
  lesson: [
    "書面でする消費貸借。引き渡すことと返還することの約束で成立する。借主が受け取る前に、当事者の一方が破産手続開始の決定を受けると、効力を失う。電磁的記録は書面とみなす(587条の2)。",
    "引渡しと返還。引き渡された物が種類や品質で契約に適合しないときは、借主はその物の価額を返還できる(590条2項)。借主は、返還時期の定めがあっても、いつでも返還できる。時期の前の返還で貸主が損害を受けたときは、貸主は賠償を請求できる(591条)。",
  ],
  choices: [
    {
      segments: [
        "書面でする消費貸借は、Bが金銭を受け取る前にAが破産手続開始の決定を受けたときは、その効力を失う。",
      ],
      correct: true,
      reasons: [
        { text: "受け取る前に当事者の一方が破産手続開始の決定を受けると、効力を失うから", correct: true },
        { text: "効力を失うのは、借主が破産した場合に限られるから", correct: false },
        { text: "当事者が破産しても、消費貸借の効力は変わらないから", correct: false },
      ],
      explanation:
        "その通り。渡す前に一方が破産すれば、効力がなくなります(民法587条の2第3項)。",
    },
    {
      segments: [
        "返還の時期を定めた場合、Bは、",
        "その時期が来るまで返還をすることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "借主は、返還の時期の定めの有無にかかわらず、いつでも返還できるから", correct: true },
        { text: "期限は貸主の利益のためだけにあるので、借主は早く返せないから", correct: false },
        { text: "期限前に返還するには、貸主の承諾が必要だから", correct: false },
      ],
      explanation:
        "誤り。借主はいつでも返せます。貸主に損害が出れば、賠償の問題になります(民法591条2項・3項)。",
    },
    {
      segments: [
        "返還の時期を定めた場合において、Bがその時期の前に返還をしたことによりAが損害を受けたときは、Aは、Bに対し、その賠償を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "時期の前の返還で貸主が損害を受けたときは、賠償を請求できると定められているから", correct: true },
        { text: "借主はいつでも返還できるので、貸主は何も請求できないから", correct: false },
        { text: "期限前に返還すると、返還そのものが無効になるから", correct: false },
      ],
      explanation:
        "その通り。早く返したことで損害が出れば、貸主は賠償を請求できます(民法591条3項)。",
    },
    {
      segments: [
        "Aから引き渡された物が品質に関して契約の内容に適合しない場合でも、",
        "Bは、同じように不適合な物を返還しなければならず、価額で返還することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "引き渡された物が契約に適合しないときは、借主はその物の価額を返還できるから", correct: true },
        { text: "借主は、適合した品質の物を返還する以外に方法がないから", correct: false },
        { text: "契約に適合しない物を受け取った借主は、返還の義務を一切負わないから", correct: false },
      ],
      explanation:
        "誤り。借主は、受け取った物の価額をお金で返すことができます(民法590条2項)。",
    },
  ],
};
