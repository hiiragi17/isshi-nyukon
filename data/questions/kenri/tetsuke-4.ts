import type { Question } from "@/types";

/** q623 手付解除(履行の着手と倍額の提供)(民法557条・545条)。Issue #1196 */
export const tetsuke4: Question = {
  id: "q623",
  topicId: "q212",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q623 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "手付解除(履行の着手と倍額の提供)",
  law: "民法557条・545条",
  scenario:
    "BがAから建物を買い、手付を交付した場合に関して、次の記述を判定せよ。",
  lesson: [
    "解除の方法。買主は手付の放棄、売主は倍額の現実の提供で解除できる。相手方が履行に着手した後はできない(557条1項)。",
    "損害賠償。手付による解除には、545条4項(解除しても損害賠償を請求できる)は適用しない(557条2項)。",
  ],
  choices: [
    {
      segments: [
        "Aが手付の倍額を現実に提供して解除する場合、Bが受領を拒んでも、現実の提供があれば、解除することができる。",
      ],
      correct: true,
      reasons: [
        { text: "現実の提供が要件で受領は要らないから", correct: true },
        { text: "受領されないと解除できないから", correct: false },
        { text: "供託しないと解除できないから", correct: false },
      ],
      explanation:
        "その通り(557条1項)。",
    },
    {
      segments: [
        "Bが手付による解除をするには、",
        "手付を放棄するほか、Aの受けた損害の全部を賠償しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "手付の放棄で足り、545条4項は適用されないから", correct: true },
        { text: "損害賠償が常に必要だから", correct: false },
        { text: "倍額を払うから", correct: false },
      ],
      explanation:
        "誤り。手付の放棄で解除でき、手付解除に損害賠償の規定は適用されません(557条)。",
    },
    {
      segments: [
        "Aが解除しようとする場合、",
        "手付と同じ額を返すと口頭で通知すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "倍額の現実の提供が必要だから", correct: true },
        { text: "口頭の通知で足りるから", correct: false },
        { text: "手付の返還で足りるから", correct: false },
      ],
      explanation:
        "誤り。倍額を現実に提供しなければなりません(557条1項)。",
    },
    {
      segments: [
        "Aが履行に着手した後は、",
        "AもBも、手付による解除をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相手方が着手した後は解除できないから", correct: true },
        { text: "着手しても解除は自由だから", correct: false },
        { text: "Aは常に解除できないから", correct: false },
      ],
      explanation:
        "誤り。Aが着手した後は、Bは手付解除できません(557条1項ただし書)。",
    },
  ],
};
