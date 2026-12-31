import type { Question } from "@/types";

/** q532 懸賞広告(期間・数人の行為・優等懸賞)(民法529条の2・531条・532条)。Issue #1096 */
export const keiyakuSeiritsu4: Question = {
  id: "q532",
  topicId: "q201",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q532 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "懸賞広告(期間・数人の行為・優等懸賞)",
  law: "民法529条の2・531条・532条",
  scenario:
    "Aが、ある行為をした者に報酬を与える旨を広告した場合について、次の記述を判定せよ(広告中に別段の意思表示はないものとする)。",
  lesson: [
    "期間と撤回。指定した行為をする期間を定めた広告は、撤回する権利を留保した場合を除き、撤回できない(529条の2第1項)。",
    "数人の行為。最初にした者だけが報酬を受ける。同時なら等しい割合。ただし性質上分割できないか、一人だけが受けるとしたときは抽選(531条)。優等者のみに与える広告は、応募の期間を定めたときに限り有効(532条1項)。",
  ],
  choices: [
    {
      segments: [
        "指定した行為をする期間を定めてした懸賞広告は、撤回をする権利を留保した場合を除き、撤回することができない。",
      ],
      correct: true,
      reasons: [
        { text: "期間を定めた広告は、原則撤回できないから", correct: true },
        { text: "懸賞広告は、いつでも撤回できるから", correct: false },
        { text: "期間を定めても、撤回は自由だから", correct: false },
      ],
      explanation:
        "その通り(529条の2第1項)。",
    },
    {
      segments: [
        "広告に定めた行為をした者が数人あるときは、最初にその行為をした者のみが報酬を受ける権利を有する。",
      ],
      correct: true,
      reasons: [
        { text: "先着の者だけが受けるから", correct: true },
        { text: "全員が等しく受けるから", correct: false },
        { text: "抽選で決めるから", correct: false },
      ],
      explanation:
        "その通り(531条1項)。",
    },
    {
      segments: [
        "広告に定めた行為をした者のうち優等者のみに報酬を与える広告は、応募の期間を定めたときに限り、その効力を有する。",
      ],
      correct: true,
      reasons: [
        { text: "応募の期間の定めが必要だから", correct: true },
        { text: "期間を定めなくても、有効だから", correct: false },
        { text: "優等懸賞は、無効だから", correct: false },
      ],
      explanation:
        "その通り(532条1項)。",
    },
    {
      segments: [
        "数人が同時に広告に定めた行為をした場合には、報酬が分割できるものであり、広告に一人だけが受けるとする定めがなくても、",
        "抽選で定めた一人だけが報酬を受ける。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "分割できるときは、等しい割合で受けるから", correct: true },
        { text: "最初の者が、全部を受けるから", correct: false },
        { text: "広告者が、選ぶから", correct: false },
      ],
      explanation:
        "誤り。各自が等しい割合で受けます(531条2項)。",
    },
  ],
};
