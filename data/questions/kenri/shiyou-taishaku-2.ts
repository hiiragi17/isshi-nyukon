import type { Question } from "@/types";

/** q342 使用貸借の終了と原状回復(民法597条・598条・599条)。Issue #848 */
export const shiyouTaishaku2: Question = {
  id: "q342",
  topicId: "q67",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「true にして、レビュー通過後にマージして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q342 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "使用貸借の終了と原状回復",
  law: "民法597条・598条・599条",
  scenario:
    "Aは、Bに自己所有の甲建物を無償で貸し、Bに引き渡した。",
  lesson: [
    "終了。期間を定めたときは期間の満了で終了する。期間を定めず目的を定めたときは、目的に従った使用収益を終えることで終了する。借主の死亡でも終了する(597条)。",
    "解除と原状回復。期間も目的も定めていないときは、貸主はいつでも解除できる。借主はいつでも解除できる(598条)。借主は附属させた物を収去する義務がある(分離できない物などは除く)。受け取った後の損傷は原状に復する。ただし借主の責めに帰することができない事由によるものは除く(599条)。",
  ],
  choices: [
    {
      segments: [
        "AB間で使用貸借の期間も使用収益の目的も定めなかった場合、Aは、いつでも契約の解除をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "期間と使用収益の目的を定めなかったときは、貸主はいつでも解除できるから", correct: true },
        { text: "解除するには、1年前に申し入れなければならないから", correct: false },
        { text: "無償の貸主は、返還を求めることができないから", correct: false },
      ],
      explanation:
        "その通り。期間も目的もなければ、貸主はいつでも解除できます(民法598条2項)。",
    },
    {
      segments: [
        "期間を定めた場合、Bは、",
        "期間が満了するまで、契約の解除をすることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "借主は、いつでも契約の解除をすることができるから", correct: true },
        { text: "借主が解除するには、貸主の承諾が必要だから", correct: false },
        { text: "期間の定めがある使用貸借は、どちらからも解除できないから", correct: false },
      ],
      explanation:
        "誤り。借りている側は、いつでもやめられます(民法598条3項)。",
    },
    {
      segments: [
        "使用貸借が終了した場合、Bは、甲建物を受け取った後に生じた損傷が自己の責めに帰することができない事由によるものであるときは、その損傷を原状に復する義務を負わない。",
      ],
      correct: true,
      reasons: [
        { text: "損傷が借主の責めに帰することができない事由によるときは、原状回復の義務を負わないから", correct: true },
        { text: "借主は、原因を問わず、すべての損傷を原状に復する義務を負うから", correct: false },
        { text: "使用貸借の借主は、原状回復の義務を一切負わないから", correct: false },
      ],
      explanation:
        "その通り。借主のせいではない損傷は、直す義務がありません(民法599条3項ただし書)。",
    },
    {
      segments: [
        "Bが甲建物に附属させた物で、分離するのに過分の費用を要するものについても、",
        "Bは、使用貸借の終了時に収去する義務を負う。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "分離できない物や分離に過分の費用を要する物については、収去義務がないから", correct: true },
        { text: "借主が附属させた物は、すべて収去しなければならないから", correct: false },
        { text: "附属させた物は、借主に収去する権利も義務もないから", correct: false },
      ],
      explanation:
        "誤り。外すのに費用がかかりすぎる物は、収去しなくてかまいません(民法599条1項ただし書)。",
    },
  ],
};
