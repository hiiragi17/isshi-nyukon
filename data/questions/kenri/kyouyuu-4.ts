import type { Question } from "@/types";

/** q506 共有(変更・管理者・債権の承継)(民法251条・252条・252条の2・254条)。Issue #1096 */
export const kyouyuu4: Question = {
  id: "q506",
  topicId: "q45",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q506 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "共有(変更・管理者・債権の承継)",
  law: "民法251条・252条・252条の2・254条",
  scenario:
    "A、B及びCが土地や建物を共有している場合について、次の記述を判定せよ。",
  lesson: [
    "変更と管理。形や効用が大きく変わる変更は、他の共有者の同意が必要(251条1項)。管理の決定が、共有者間の決定に基づいて使用している共有者に特別の影響を及ぼすときは、その承諾が要る(252条3項)。",
    "管理者と債権。管理者は管理に関する行為ができるが、形状や効用の著しい変更には全員の同意が必要(252条の2第1項)。共有者間の共有物に関する債権は、特定承継人にも行使できる(254条)。",
  ],
  choices: [
    {
      segments: [
        "共有者の一人が共有物について他の共有者に対して有する債権は、その特定承継人に対しても行使することができる。",
      ],
      correct: true,
      reasons: [
        { text: "持分を譲り受けた人にも、請求できるから", correct: true },
        { text: "債権は、元の共有者にしか行使できないから", correct: false },
        { text: "持分が譲渡されると、債権は消えるから", correct: false },
      ],
      explanation:
        "その通り(254条)。",
    },
    {
      segments: [
        "共有物の管理に関する事項の決定が、共有者間の決定に基づいて共有物を使用する共有者に特別の影響を及ぼすべきときは、その承諾を得なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "特別の影響を受ける人の承諾が必要だから", correct: true },
        { text: "過半数で決めれば、承諾は不要だから", correct: false },
        { text: "使用している人の同意は、いつも不要だから", correct: false },
      ],
      explanation:
        "その通り(252条3項)。",
    },
    {
      segments: [
        "共有者が他の共有者の所在を知ることができないときは、裁判所は、共有者の請求により、所在不明の者以外の他の共有者の同意を得て共有物に変更を加えることができる旨の裁判をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "所在不明者を除いて、裁判で変更を認められるから", correct: true },
        { text: "所在不明者がいると、変更は一切できないから", correct: false },
        { text: "所在不明者の持分は、当然に失われるから", correct: false },
      ],
      explanation:
        "その通り(251条2項)。",
    },
    {
      segments: [
        "共有物の管理者は、",
        "共有者の全員の同意を得なくても、共有物の形状又は効用の著しい変更を伴う変更を加えることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "著しい変更には、全員の同意が必要だから", correct: true },
        { text: "管理者は、何でも単独で決められるから", correct: false },
        { text: "管理者は、保存行為しかできないから", correct: false },
      ],
      explanation:
        "誤り。全員の同意が必要です(252条の2第1項)。",
    },
  ],
};
