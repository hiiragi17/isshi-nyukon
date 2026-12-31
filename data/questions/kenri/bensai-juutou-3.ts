import type { Question } from "@/types";

/** q504 弁済の充当(法定充当)(民法488条・491条)。Issue #1096 */
export const bensaiJuutou3: Question = {
  id: "q504",
  topicId: "q283",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q504 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "弁済の充当(法定充当)",
  law: "民法488条・491条",
  scenario:
    "AがBに対して同種の給付を目的とする数個の債務を負い、提供した給付が全部の債務を消すのに足りないのに、当事者のどちらも充当の指定をせず、合意もない場合などについて、次の記述を判定せよ(利息・費用はないものとする)。",
  lesson: [
    "法定充当の順序。弁済期にあるものを先にする(488条4項1号)。全て弁済期にあるか、ないときは、債務者の利益が多いものが先(2号)。",
    "同じときの扱い。利益が同じなら、弁済期が先に来たもの、又は来るべきものが先(3号)。それも同じなら各債務の額に応じて充当する(4号)。1個の債務を数個の給付で返すときも準用する(491条)。",
  ],
  choices: [
    {
      segments: [
        "全ての債務が弁済期にあるときは、債務者のために弁済の利益が多いものに先に充当する。",
      ],
      correct: true,
      reasons: [
        { text: "同じ弁済期の状態なら、債務者に有利な順にするから", correct: true },
        { text: "債権者に有利な順にするから", correct: false },
        { text: "金額の大きい順にするから", correct: false },
      ],
      explanation:
        "その通り(488条4項2号)。",
    },
    {
      segments: [
        "債務者のための弁済の利益が相等しいときは、弁済期が先に到来したもの又は先に到来すべきものに先に充当する。",
      ],
      correct: true,
      reasons: [
        { text: "利益が同じなら、弁済期の順にするから", correct: true },
        { text: "利益が同じなら、金額の大きい順だから", correct: false },
        { text: "利益が同じなら、債権者が決めるから", correct: false },
      ],
      explanation:
        "その通り(488条4項3号)。",
    },
    {
      segments: [
        "1個の債務の弁済として数個の給付をすべき場合に、提供した給付が全部を消すのに足りないときは、弁済の充当に関する規定が準用される。",
      ],
      correct: true,
      reasons: [
        { text: "数個の給付にも、充当の規定が準用されるから", correct: true },
        { text: "数個の給付には、充当の規定が使えないから", correct: false },
        { text: "その場合は、裁判所が充当先を決めるから", correct: false },
      ],
      explanation:
        "その通り(491条)。",
    },
    {
      segments: [
        "弁済の利益も弁済期も同じ債務については、",
        "古く成立した債務から順に、全額を充当する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "各債務の額に応じて充当するから", correct: true },
        { text: "この場合は、債権者が自由に決めるから", correct: false },
        { text: "この場合は、弁済が無効になるから", correct: false },
      ],
      explanation:
        "誤り。各債務の額に応じます(488条4項4号)。",
    },
  ],
};
