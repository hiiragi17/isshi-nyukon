import type { Question } from "@/types";

/** q531 所有者不明土地管理人(辞任・解任・費用)(民法264条の6・264条の7)。Issue #1096 */
export const shoyuushaFumeiTochi4: Question = {
  id: "q531",
  topicId: "q131",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q531 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "所有者不明土地管理人(辞任・解任・費用)",
  law: "民法264条の6・264条の7",
  scenario:
    "裁判所が所有者不明土地管理人を選任した場合について、次の記述を判定せよ。",
  lesson: [
    "解任と辞任。任務違反で著しい損害を与えたことなど重要な事由があるときは、利害関係人の請求で解任できる。辞任は、正当な事由があるときに裁判所の許可を得て(264条の6)。",
    "費用と報酬。管理人は、裁判所が定める額の費用の前払と報酬を受けられる。必要な費用と報酬は、土地の所有者の負担(264条の7)。",
  ],
  choices: [
    {
      segments: [
        "所有者不明土地管理人は、正当な事由があるときは、裁判所の許可を得て、辞任することができる。",
      ],
      correct: true,
      reasons: [
        { text: "正当な事由と裁判所の許可があるから", correct: true },
        { text: "一度選任されると、辞任できないから", correct: false },
        { text: "利害関係人の同意だけで足りるから", correct: false },
      ],
      explanation:
        "その通り(264条の6第2項)。",
    },
    {
      segments: [
        "所有者不明土地管理人がその任務に違反して所有者不明土地等に著しい損害を与えたときは、裁判所は、利害関係人の請求により、管理人を解任することができる。",
      ],
      correct: true,
      reasons: [
        { text: "任務違反の損害は、解任の事由になるから", correct: true },
        { text: "裁判所は、解任できないから", correct: false },
        { text: "請求がなくても、当然に解任されるから", correct: false },
      ],
      explanation:
        "その通り(264条の6第1項)。",
    },
    {
      segments: [
        "所有者不明土地管理人は、所有者不明土地等から、裁判所が定める額の費用の前払及び報酬を受けることができる。",
      ],
      correct: true,
      reasons: [
        { text: "裁判所が定める額を受けられるから", correct: true },
        { text: "管理人は、無報酬だから", correct: false },
        { text: "額は、管理人が自由に決めるから", correct: false },
      ],
      explanation:
        "その通り(264条の7第1項)。",
    },
    {
      segments: [
        "所有者不明土地管理人は、やむを得ないときは、",
        "裁判所の許可を得ないで、いつでも辞任することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "辞任には、正当な事由と裁判所の許可が要るから", correct: true },
        { text: "管理人は、委任の受任者と同じだから", correct: false },
        { text: "届け出れば足りるから", correct: false },
      ],
      explanation:
        "誤り。正当な事由があるときに、裁判所の許可を得て辞任します(264条の6第2項)。",
    },
  ],
};
