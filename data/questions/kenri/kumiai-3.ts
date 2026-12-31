import type { Question } from "@/types";

/** q483 組合(業務の執行と脱退事由)(民法670条・670条の2・677条・679条)。Issue #1096 */
export const kumiai3: Question = {
  id: "q483",
  topicId: "q284",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q483 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "組合(業務の執行と脱退事由)",
  law: "民法670条・670条の2・677条・679条",
  scenario:
    "A・B・Cが出資して共同の事業を営む組合契約(業務執行者は置いていない。)について、次の記述を判定せよ。",
  lesson: [
    "代理と常務。業務の執行で組合員の過半数の同意を得れば、他の組合員を代理できる(670条の2第1項)。常務は各組合員が単独でできるが、完了前に他の組合員が異議を述べたときは別(670条5項)。",
    "債権者と脱退。組合員の債権者は、組合財産に権利を行使できない(677条)。組合員は、死亡、破産手続開始の決定、後見開始の審判、除名で脱退する(679条)。",
  ],
  choices: [
    {
      segments: [
        "組合の常務は、各組合員が単独で行うことができるが、その完了前に他の組合員が異議を述べたときは、この限りでない。",
      ],
      correct: true,
      reasons: [
        { text: "日常の業務は単独ででき、異議があれば別だから", correct: true },
        { text: "常務も、全員の同意がなければできないから", correct: false },
        { text: "常務は、一人でした場合は必ず無効だから", correct: false },
      ],
      explanation:
        "その通り(670条5項)。",
    },
    {
      segments: [
        "Aの個人の債権者は、Aに対する債権を回収するため、",
        "組合財産についてその権利を行使することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "組合員の債権者は、組合財産に手を出せないから", correct: true },
        { text: "組合財産は、各組合員の単独所有だから", correct: false },
        { text: "組合員の債権者は、組合の債権者と同じ扱いだから", correct: false },
      ],
      explanation:
        "誤り。行使できません(677条)。",
    },
    {
      segments: [
        "Bが後見開始の審判を受けた場合でも、Bは、",
        "組合を脱退することはない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "後見開始の審判は、法定の脱退事由だから", correct: true },
        { text: "後見開始の審判では、組合が当然に解散するから", correct: false },
        { text: "脱退するのは、死亡した場合だけだから", correct: false },
      ],
      explanation:
        "誤り。脱退します(679条3号)。",
    },
    {
      segments: [
        "各組合員は、組合の業務を執行する場合において、組合員の過半数の同意を得たときでも、",
        "他の組合員を代理することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "過半数の同意を得れば、他の組合員を代理できるから", correct: true },
        { text: "代理できるのは、全員の同意がある場合だけだから", correct: false },
        { text: "組合員は、常に単独で全員を代理できるから", correct: false },
      ],
      explanation:
        "誤り。代理できます(670条の2第1項)。",
    },
  ],
};
