import type { Question } from "@/types";

/** q621 期間の計算(起算と満了)(民法138条・140条・141条・143条)。Issue #1196 */
export const kikanKeisan4: Question = {
  id: "q621",
  topicId: "q208",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q621 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "期間の計算(起算と満了)",
  law: "民法138条・140条・141条・143条",
  scenario:
    "期間の計算に関して、次の記述を判定せよ(休日の特例は考えない)。",
  lesson: [
    "起算。日・週・月・年で定めた期間は、初日を算入しない。ただし午前零時から始まるときは算入する(140条)。末日の終了で満了する(141条)。",
    "暦。週・月・年の期間は暦に従う。初めから起算しないときは、最後の週などの起算日に応当する日の前日に満了する(143条)。",
  ],
  choices: [
    {
      segments: [
        "期間の計算方法は、法令や裁判上の命令に特別の定めがあるか、法律行為に別段の定めがある場合を除き、民法の規定に従う。",
      ],
      correct: true,
      reasons: [
        { text: "別段の定めがなければ民法によるから", correct: true },
        { text: "必ず民法によるから", correct: false },
        { text: "当事者の合意はできないから", correct: false },
      ],
      explanation:
        "その通り(138条)。",
    },
    {
      segments: [
        "5月10日の午後2時に「今から3日間」と定めた場合、その期間は、5月13日の終了をもって満了する。",
      ],
      correct: true,
      reasons: [
        { text: "初日不算入で5月11日から起算するから", correct: true },
        { text: "5月12日に満了するから", correct: false },
        { text: "5月13日の午後2時に満了するから", correct: false },
      ],
      explanation:
        "その通り(140条・141条)。",
    },
    {
      segments: [
        "3月15日の午前10時に「今から1か月」と定めた場合、その期間は、4月15日の終了をもって満了する。",
      ],
      correct: true,
      reasons: [
        { text: "3月16日から起算し、応当日の前日は4月15日だから", correct: true },
        { text: "4月14日に満了するから", correct: false },
        { text: "4月16日に満了するから", correct: false },
      ],
      explanation:
        "その通り(140条・143条2項)。",
    },
    {
      segments: [
        "7月1日の午前零時から1か月という期間を定めた場合、その期間は、",
        "8月1日の終了をもって満了する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "暦に従い7月31日の終了で満了するから", correct: true },
        { text: "翌月の応当日に満了するから", correct: false },
        { text: "30日後に満了するから", correct: false },
      ],
      explanation:
        "誤り。月の初めから起算するときは、暦に従い7月31日で満了します(143条1項)。",
    },
  ],
};
