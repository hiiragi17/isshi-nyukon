import type { Question } from "@/types";

/** q339 分割債権と不可分債務(民法427条・430条・431条・436条・440条)。Issue #848 */
export const bunkatsuFukabun: Question = {
  id: "q339",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q339 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "分割債権と不可分債務",
  law: "民法427条・430条・431条",
  scenario:
    "A・B・Cが、Dに対して債権を持ち、又は債務を負う場面を考える(別段の意思表示はないものとする)。",
  lesson: [
    "分割が原則。数人の債権者や債務者がいる場合、別段の意思表示がなければ、各自が等しい割合で権利を持ち、義務を負う(427条)。",
    "不可分。目的が性質上分けられないとき、不可分債務には連帯債務の規定を準用する(混同の440条を除く。430条)。このため債権者は、債務者の1人に全部を請求できる(436条の準用)。不可分のものが可分になったときは、各債権者は自分の部分だけを請求でき、各債務者は負担部分だけの責任を負う(431条)。",
  ],
  choices: [
    {
      segments: [
        "A・B・CがDから300万円を借りた場合、別段の意思表示がなければ、Aは、Dに100万円の返還義務を負う。",
      ],
      correct: true,
      reasons: [
        { text: "別段の意思表示がないときは、各債務者は等しい割合で義務を負うから", correct: true },
        { text: "数人で借りた場合は、当然に全員が全額の返還義務を負うから", correct: false },
        { text: "各自の返還義務の割合は、収入に応じて決まるから", correct: false },
      ],
      explanation:
        "その通り。分けられる債務は、人数で等分するのが原則です(民法427条)。",
    },
    {
      segments: [
        "A・B・Cが共同で1台の自動車をDに引き渡す不可分債務を負う場合、Dは、Aに対し、自動車の引渡しを請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "不可分債務には連帯債務の規定が準用され、債権者は債務者の1人に全部の履行を請求できるから", correct: true },
        { text: "不可分債務は、債務者全員に同時に請求しなければならないから", correct: false },
        { text: "各債務者は、自分の持分の割合だけ引き渡せば足りるから", correct: false },
      ],
      explanation:
        "その通り。分けられない物の引渡しは、1人に全部を請求できます(民法430条・436条)。",
    },
    {
      segments: [
        "不可分債務が可分債務に変わった場合でも、",
        "各債務者は、引き続き全部について履行の責任を負う。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "不可分債務が可分債務となったときは、各債務者はその負担部分についてのみ責任を負うから", correct: true },
        { text: "債務の性質は、成立した後に変わることがないから", correct: false },
        { text: "可分債務に変わると、債務は消滅するから", correct: false },
      ],
      explanation:
        "誤り。分けられる債務になれば、各自の負担部分だけになります(民法431条)。",
    },
    {
      segments: [
        "不可分債務の債務者の1人であるAとDとの間に混同があった場合、",
        "Aは、弁済をしたものとみなされる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "不可分債務には連帯債務の規定が準用されるが、混同の規定は除かれるから", correct: true },
        { text: "混同が生じると、すべての債務者の債務が当然に消滅するから", correct: false },
        { text: "不可分債務には、連帯債務の規定は一切準用されないから", correct: false },
      ],
      explanation:
        "誤り。連帯債務では混同した人は弁済したとみなされますが(440条)、不可分債務には準用されません(民法430条)。",
    },
  ],
};
