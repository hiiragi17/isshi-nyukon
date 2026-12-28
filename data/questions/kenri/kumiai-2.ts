import type { Question } from "@/types";

/** q349 組合の財産と損益分配(民法667条の2・667条の3・674条・676条)。Issue #848 */
export const kumiai2: Question = {
  id: "q349",
  topicId: "q284",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「Trueにしてレビュー通ったらマージして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q349 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "組合の財産と損益分配",
  law: "民法667条の2・667条の3・674条・676条",
  scenario:
    "A・B・Cは、出資をして共同の事業を営む組合契約を結んだ。",
  lesson: [
    "契約の特則。他の組合員が出資しないことを理由に、組合契約を解除することはできない(667条の2)。一人の意思表示に無効や取消しの原因があっても、他の組合員の間では効力は妨げられない(667条の3)。",
    "損益と財産。分配の割合を定めなければ、出資の価額に応じて定める(674条)。組合員は、清算前に組合財産の分割を求めることができない(676条)。",
  ],
  choices: [
    {
      segments: [
        "Aの意思表示に取消しの原因がある場合、",
        "BとCの間でも、組合契約は当然に効力を失う。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "一人に取消しの原因があっても、他の組合員の間では効力が妨げられないから", correct: true },
        { text: "組合契約は、全員の意思表示がそろわなければ効力がないから", correct: false },
        { text: "取消しの原因がある者がいると、組合は解散するから", correct: false },
      ],
      explanation:
        "誤り。残りの組合員の間では、契約はそのまま有効です(民法667条の3)。",
    },
    {
      segments: [
        "損益分配の割合を定めなかったときは、その割合は、各組合員の出資の価額に応じて定める。",
      ],
      correct: true,
      reasons: [
        { text: "割合の定めがないときは、出資の価額に応じて定めるから", correct: true },
        { text: "定めがないときは、常に頭数で均等に分けるから", correct: false },
        { text: "定めがないときは、業務執行の量に応じて分けるから", correct: false },
      ],
      explanation:
        "その通り。出した額に応じて分けます(民法674条1項)。",
    },
    {
      segments: [
        "組合員Aは、",
        "清算前であっても、組合財産の分割を求めることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "組合員は、清算前に組合財産の分割を求めることができないから", correct: true },
        { text: "組合財産は通常の共有なので、いつでも分割を請求できるから", correct: false },
        { text: "他の組合員の過半数の同意があれば、当然に分割を請求する権利があるから", correct: false },
      ],
      explanation:
        "誤り。清算の前は、分けるよう求めることはできません(民法676条3項)。",
    },
    {
      segments: [
        "Bが出資の履行をしない場合、Aは、",
        "これを理由として、組合契約を解除することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "組合員は、他の組合員の債務不履行を理由に組合契約を解除できないから", correct: true },
        { text: "相手が債務を履行しないときは、どの契約でも解除できるから", correct: false },
        { text: "組合契約の解除は、催告をすればいつでも認められるから", correct: false },
      ],
      explanation:
        "誤り。組合では、相手の不履行を理由にした解除は認められません(民法667条の2第2項)。",
    },
  ],
};
