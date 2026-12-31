import type { Question } from "@/types";

/** q534 相続と共有持分・債権と債務の承継(民法898条・899条の2・902条の2)。Issue #1096 */
export const souzokuTouki4: Question = {
  id: "q534",
  topicId: "q22",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q534 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "相続と共有持分・債権と債務の承継",
  law: "民法898条・899条の2・902条の2",
  scenario:
    "Aが死亡し、子のBとCが相続した場合について、次の記述を判定せよ。",
  lesson: [
    "共有と持分。相続人が数人あるときは相続財産は共有。共有の規定の適用では、900条〜902条で算定した相続分が持分になる(898条)。",
    "承継の通知と債務。法定相続分を超えて債権を承継した者が遺言や分割の内容を明らかにして通知すれば、全員が通知したとみなされる(899条の2第2項)。相続分の指定があっても、債権者は法定相続分に応じて権利行使できる(指定の承継を承認したときを除く。902条の2)。",
  ],
  choices: [
    {
      segments: [
        "遺産の分割により法定相続分を超える債権を承継したBが、遺産の分割の内容を明らかにして債務者にその承継の通知をしたときは、共同相続人の全員が債務者に通知をしたものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "内容を明らかにした通知で、全員の通知とみなすから", correct: true },
        { text: "債務者が承諾しなければ、対抗できないから", correct: false },
        { text: "Cが通知しなければ、対抗できないから", correct: false },
      ],
      explanation:
        "その通り(899条の2第2項)。",
    },
    {
      segments: [
        "相続財産について共有に関する規定を適用するときは、900条から902条までの規定により算定した相続分が、各相続人の共有持分となる。",
      ],
      correct: true,
      reasons: [
        { text: "相続分が持分になるから", correct: true },
        { text: "持分は、常に均等だから", correct: false },
        { text: "持分は、登記で決まるから", correct: false },
      ],
      explanation:
        "その通り(898条2項)。",
    },
    {
      segments: [
        "遺言で相続分の指定がされた場合でも、Aの債権者は、各共同相続人に対し、法定相続分に応じてその権利を行使することができる(指定された相続分の承継を債権者が承認していないものとする)。",
      ],
      correct: true,
      reasons: [
        { text: "承認がなければ、法定相続分で行使できるから", correct: true },
        { text: "指定があれば、指定分だけになるから", correct: false },
        { text: "債権者は、指定に拘束されるから", correct: false },
      ],
      explanation:
        "その通り(902条の2)。",
    },
    {
      segments: [
        "Aの債権者が共同相続人の一人に対して指定された相続分に応じた債務の承継を承認した場合でも、",
        "各共同相続人に対し、法定相続分に応じて権利を行使することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "承認したときは、そうできないから", correct: true },
        { text: "承認は、効力がないから", correct: false },
        { text: "債権者は、常に選べるから", correct: false },
      ],
      explanation:
        "誤り。承認したときは、法定相続分に応じた行使はできません(902条の2ただし書)。",
    },
  ],
};
