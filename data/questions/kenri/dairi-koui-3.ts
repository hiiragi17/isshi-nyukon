import type { Question } from "@/types";

/** q478 代理行為(事実の有無・権限の範囲)(民法101条・102条・103条)。Issue #1096 */
export const dairiKoui3: Question = {
  id: "q478",
  topicId: "q275",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q478 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "代理行為(事実の有無・権限の範囲)",
  law: "民法101条・102条・103条",
  scenario:
    "AがBを代理人とした場合などの代理について、次の記述を判定せよ。",
  lesson: [
    "代理人基準と能力。相手方の意思表示の効力が、受けた者がある事情を知っていたかなどで左右される場合、代理人を基準に決める(101条2項)。制限行為能力者が代理人としてした行為は能力の制限で取り消せないが、他の制限行為能力者の法定代理人としてした行為は別(102条)。",
    "権限の定めのない代理人。保存行為と、物や権利の性質を変えない範囲の利用・改良だけができる(103条)。",
  ],
  choices: [
    {
      segments: [
        "相手方が代理人に対してした意思表示の効力が、意思表示を受けた者がある事情を知っていたことによって影響を受けるべき場合には、その事実の有無は、代理人について決する。",
      ],
      correct: true,
      reasons: [
        { text: "意思表示を受けるのは代理人だから", correct: true },
        { text: "どんな場合も、本人について決めるから", correct: false },
        { text: "相手方の事情だけで決まるから", correct: false },
      ],
      explanation:
        "その通り(101条2項)。",
    },
    {
      segments: [
        "制限行為能力者が、他の制限行為能力者の法定代理人としてした行為は、行為能力の制限を理由とする取消しの対象となり得る。",
      ],
      correct: true,
      reasons: [
        { text: "この場合は、取り消せないという原則の例外だから", correct: true },
        { text: "制限行為能力者の代理行為は、すべて取り消せないから", correct: false },
        { text: "制限行為能力者は、そもそも法定代理人になれないから", correct: false },
      ],
      explanation:
        "その通り(102条ただし書)。",
    },
    {
      segments: [
        "権限の定めのない代理人は、保存行為をする権限を有する。",
      ],
      correct: true,
      reasons: [
        { text: "保存行為は、本人の利益を守る行為だから", correct: true },
        { text: "権限の定めがなければ、何もすることができないから", correct: false },
        { text: "保存行為には、本人の書面の同意が必要だから", correct: false },
      ],
      explanation:
        "その通り(103条1号)。",
    },
    {
      segments: [
        "権限の定めのない代理人は、代理の目的である物の性質を変えない範囲内であっても、",
        "その物の利用を目的とする行為をする権限を有しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "性質を変えない範囲の利用は、できるから", correct: true },
        { text: "利用は、本人だけができる行為だから", correct: false },
        { text: "代理人の利用行為は、常に権限の超越になるから", correct: false },
      ],
      explanation:
        "誤り。できます(103条2号)。",
    },
  ],
};
