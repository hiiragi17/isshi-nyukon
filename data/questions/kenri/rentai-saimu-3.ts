import type { Question } from "@/types";

/** q433 連帯債務(民法439条・441条・442条・445条)。Issue #848 */
export const rentaiSaimu3: Question = {
  id: "q433",
  topicId: "q68",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「true にしてレビューを通ったらマージまで進めてよい」(別セッションから中継)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q433 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "連帯債務",
  law: "民法439条・441条・442条・445条",
  scenario:
    "A・B・Cは、Dに対して300万円の連帯債務を負っている(負担部分は平等とする)。次の記述を判定せよ。",
  lesson: [
    "相対的効力と例外。更改、相殺の援用、混同は全員に効力が及ぶ。それ以外の事由は、原則として他に及ばないが、Dと他の債務者が別段の意思を表示すれば、その意思に従う(438条〜441条)。相殺を援用しない間は、他の債務者は負担部分の限度で履行を拒める(439条2項)。",
    "求償。免除や時効があった人にも、求償できる。求償には、免責の日以後の法定利息なども含まれる(442条・445条)。",
  ],
  choices: [
    {
      segments: [
        "AがDに対して反対債権を有する場合、Aが相殺を援用しない間は、BとCは、Aの負担部分の限度で、Dに対して債務の履行を拒むことができる。",
      ],
      correct: true,
      reasons: [
        { text: "援用しない間は、負担部分の限度で拒めるから", correct: true },
        { text: "他人の債権で、BとCが相殺の意思表示をできるから", correct: false },
        { text: "相殺を援用できる人がいても、BとCには関係がないから", correct: false },
      ],
      explanation:
        "その通り(439条2項)。",
    },
    {
      segments: [
        "DがAの債務を免除した後に、Bが弁済をして共同の免責を得たときは、Bは、Aに対しても求償することができる。",
      ],
      correct: true,
      reasons: [
        { text: "免除された人にも、求償できるから", correct: true },
        { text: "免除された人には、求償できないから", correct: false },
        { text: "免除があると、全員の債務がなくなるから", correct: false },
      ],
      explanation:
        "その通り(445条)。",
    },
    {
      segments: [
        "DとBが別段の意思を表示していた場合、DがAの債務を免除したことのBに対する効力は、その意思に従う。",
      ],
      correct: true,
      reasons: [
        { text: "別段の意思があれば、その意思に従うから", correct: true },
        { text: "相対的効力の決まりは、合意で変えられないから", correct: false },
        { text: "合意には、A・B・C全員の参加が必ず必要だから", correct: false },
      ],
      explanation:
        "その通り(441条ただし書)。",
    },
    {
      segments: [
        "Bが弁済をしてAに求償する場合、その求償には、",
        "弁済があった日以後の法定利息は含まれない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "求償には、免責の日以後の法定利息も含まれるから", correct: true },
        { text: "利息が付くのは、催告をした場合だけだから", correct: false },
        { text: "求償できるのは、元本の半分までだから", correct: false },
      ],
      explanation:
        "誤り。法定利息も含まれます(442条2項)。",
    },
  ],
};
