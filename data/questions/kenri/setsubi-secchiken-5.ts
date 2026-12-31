import type { Question } from "@/types";

/** q615 ライフライン設備の設置権(通知・場所・費用)(民法213条の2・213条の3)。Issue #1196 */
export const setsubiSecchiken5: Question = {
  id: "q615",
  topicId: "q127",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q615 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "ライフライン設備の設置権(通知・場所・費用)",
  law: "民法213条の2・213条の3",
  scenario:
    "他の土地に水道管を設置しなければ給水を受けられない土地の所有者Aに関して、次の記述を判定せよ。",
  lesson: [
    "権利と通知。必要な範囲で他の土地に設備を置ける。場所と方法は損害が最も少ないものを選び、あらかじめ目的、場所及び方法を通知する(213条の2第1項〜3項)。",
    "費用。他人の設備を使うなら、開始の損害の償金と、利益の割合に応じた費用を負担する(6項・7項)。分割で生じた場合は、他の分割者の土地のみに設置でき、償金は不要(213条の3)。",
  ],
  choices: [
    {
      segments: [
        "Aは、他の土地に設備を設置するときは、あらかじめ、その目的、場所及び方法を、他の土地の所有者と現にその土地を使用している者に通知しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "所有者と現使用者への事前通知が必要だから", correct: true },
        { text: "所有者の承諾があれば足りるから", correct: false },
        { text: "事後の通知でよいから", correct: false },
      ],
      explanation:
        "その通り(213条の2第3項)。",
    },
    {
      segments: [
        "Aが他人の所有する設備を使用する場合、Aは、その利益を受ける割合に応じて、設備の修繕と維持の費用を負担しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "利益の割合に応じて負担するから", correct: true },
        { text: "設備の所有者が全部負担するから", correct: false },
        { text: "使用者は負担しないから", correct: false },
      ],
      explanation:
        "その通り(213条の2第7項)。",
    },
    {
      segments: [
        "土地の分割により給水を受けられない土地が生じ、その所有者が他の分割者の土地に設備を設置する場合、",
        "その土地の損害について、常に償金を支払わなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "分割の場合は償金が不要だから", correct: true },
        { text: "損害があれば常に払うから", correct: false },
        { text: "分割者には補償が必要だから", correct: false },
      ],
      explanation:
        "誤り。213条の3では213条の2第5項が適用されず、償金は不要です。",
    },
    {
      segments: [
        "設備の設置の場所及び方法は、他の土地又は他人が所有する設備のために損害が最も少ないものを選ばなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "損害が最も少ないものを選ぶ義務があるから", correct: true },
        { text: "設置者に都合のよい方法でよいから", correct: false },
        { text: "所有者が指定するから", correct: false },
      ],
      explanation:
        "その通り(213条の2第2項)。",
    },
  ],
};
