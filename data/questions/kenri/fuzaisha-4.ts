import type { Question } from "@/types";

/** q521 不在者の財産管理(改任と目録)(民法25条・26条・27条)。Issue #1096 */
export const fuzaisha4: Question = {
  id: "q521",
  topicId: "q177",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q521 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "不在者の財産管理(改任と目録)",
  law: "民法25条・26条・27条",
  scenario:
    "不在者Aの財産の管理について、次の記述を判定せよ。",
  lesson: [
    "命令と改任。Aの不在中に管理人の権限が消滅したときも、家庭裁判所は必要な処分を命じられる(25条1項後段)。Aが管理人を置いた場合で生死が不明なときは、改任できる(26条)。",
    "目録と処分。選任した管理人は目録を作り、費用はAの財産から出す(27条1項)。生死不明なら、Aが置いた管理人にも目録を命じられる(同条2項)。保存に必要な処分も命じられる(同条3項)。",
  ],
  choices: [
    {
      segments: [
        "不在中にAが置いた管理人の権限が消滅したときは、家庭裁判所は、利害関係人の請求により、財産の管理について必要な処分を命ずることができる。",
      ],
      correct: true,
      reasons: [
        { text: "権限の消滅でも、処分を命じられるから", correct: true },
        { text: "一度置いた管理人がいれば、裁判所は関与できないから", correct: false },
        { text: "管理人の権限は、消滅することがないから", correct: false },
      ],
      explanation:
        "その通り(25条1項後段)。",
    },
    {
      segments: [
        "Aが管理人を置いた場合において、Aの生死が明らかでないときは、家庭裁判所は、利害関係人の請求により、管理人を改任することができる。",
      ],
      correct: true,
      reasons: [
        { text: "生死不明なら、改任できるから", correct: true },
        { text: "本人が置いた管理人は、改任できないから", correct: false },
        { text: "改任には、本人の同意が必要だから", correct: false },
      ],
      explanation:
        "その通り(26条)。",
    },
    {
      segments: [
        "Aの生死が明らかでない場合において、利害関係人の請求があるときは、家庭裁判所は、Aが置いた管理人にも、管理すべき財産の目録の作成を命ずることができる。",
      ],
      correct: true,
      reasons: [
        { text: "生死不明なら、目録を命じられるから", correct: true },
        { text: "目録は、裁判所が選んだ管理人だけが作るから", correct: false },
        { text: "目録の作成は、任意だから", correct: false },
      ],
      explanation:
        "その通り(27条2項)。",
    },
    {
      segments: [
        "家庭裁判所は、選任した管理人に対し、",
        "不在者の財産の保存に必要な処分を命ずることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "保存に必要な処分を命じられるから", correct: true },
        { text: "管理人は、何でも自由にできるから", correct: false },
        { text: "管理人には、裁判所の監督がないから", correct: false },
      ],
      explanation:
        "誤り。命じることができます(27条3項)。",
    },
  ],
};
