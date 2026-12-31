import type { Question } from "@/types";

/** q626 付合・混和と償金(民法243条・244条・245条・248条)。Issue #1196 */
export const tenpu4: Question = {
  id: "q626",
  topicId: "q281",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q626 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "付合・混和と償金",
  law: "民法243条・244条・245条・248条",
  scenario:
    "動産の付合と混和に関して、次の記述を判定せよ。",
  lesson: [
    "付合。損傷しなければ分離できないか分離に過分の費用がかかるときは、主たる動産の所有者に帰属(243条)。主従を区別できなければ価格の割合で共有(244条)。",
    "混和と償金。混和して識別できない場合も同じ扱い(245条)。所有権を失うなどの損失を受けた者は、不当利得の規定で償金を請求できる(248条)。",
  ],
  choices: [
    {
      segments: [
        "所有者の異なる液体が混ざり合って識別できなくなった場合には、動産の付合に関する規定が準用される。",
      ],
      correct: true,
      reasons: [
        { text: "混和には付合の規定が準用されるから", correct: true },
        { text: "混和は共有にならないから", correct: false },
        { text: "加工の規定だけを使うから", correct: false },
      ],
      explanation:
        "その通り(245条)。",
    },
    {
      segments: [
        "付合した動産に主従の区別がないときは、",
        "各動産の所有者は、価格の割合にかかわらず、持分が均等の共有者となる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "価格の割合で共有するから", correct: true },
        { text: "均等が原則だから", correct: false },
        { text: "早い方が所有するから", correct: false },
      ],
      explanation:
        "誤り。付合の時の価格の割合に応じて共有します(244条)。",
    },
    {
      segments: [
        "付合により動産の所有権を失ったことで損失を受けた者は、",
        "他の所有者に対して、償金を請求することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "248条により償金を請求できるから", correct: true },
        { text: "所有権を失うだけだから", correct: false },
        { text: "付合は正当な取得だから", correct: false },
      ],
      explanation:
        "誤り。不当利得の規定に従い、償金を請求できます(248条)。",
    },
    {
      segments: [
        "主従を区別できる付合した動産で、分離するのに過分の費用がかかる場合、",
        "各所有者は、費用を負担して、必ず分離を請求することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "合成物の所有権が帰属するから", correct: true },
        { text: "分離請求が原則だから", correct: false },
        { text: "共有になるから", correct: false },
      ],
      explanation:
        "誤り。この場合も243条の規定により主たる動産の所有者に帰属します。",
    },
  ],
};
