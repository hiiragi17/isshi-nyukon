import type { Question } from "@/types";

/** q516 代理(能力・濫用・消滅)(民法102条・106条・107条・111条)。Issue #1096 */
export const hyokenDairi4: Question = {
  id: "q516",
  topicId: "q63",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q516 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "代理(能力・濫用・消滅)",
  law: "民法102条・106条・107条・111条",
  scenario:
    "代理について、次の記述を判定せよ。",
  lesson: [
    "能力と濫用。制限行為能力者が代理人としてした行為は、能力の制限を理由に取り消せない(他の制限行為能力者の法定代理人としての行為は別。102条)。代理人が自分や第三者の利益を図り、相手方が知り又は知ることができたときは、無権代理とみなす(107条)。",
    "復代理と消滅。復代理人は、本人と第三者に対し、代理人と同一の権利義務を持つ(106条2項)。代理権は、本人の死亡、代理人の死亡・破産・後見開始で消滅する(111条1項)。",
  ],
  choices: [
    {
      segments: [
        "代理人が自己の利益を図る目的で代理権の範囲内の行為をした場合において、相手方がその目的を知ることができたときは、その行為は、代理権を有しない者がした行為とみなす。",
      ],
      correct: true,
      reasons: [
        { text: "相手方が知り得たときは、濫用として無権代理になるから", correct: true },
        { text: "目的が何でも、有効な代理行為になるから", correct: false },
        { text: "相手方が知り得たときでも、本人に必ず帰属するから", correct: false },
      ],
      explanation:
        "その通り(107条)。",
    },
    {
      segments: [
        "復代理人は、本人及び第三者に対して、その権限の範囲内において、代理人と同一の権利を有し、義務を負う。",
      ],
      correct: true,
      reasons: [
        { text: "復代理人は、代理人と同じ地位に立つから", correct: true },
        { text: "復代理人は、代理人に対してだけ義務を負うから", correct: false },
        { text: "復代理人には、権利がないから", correct: false },
      ],
      explanation:
        "その通り(106条2項)。",
    },
    {
      segments: [
        "代理権は、代理人が後見開始の審判を受けたときは、消滅する。",
      ],
      correct: true,
      reasons: [
        { text: "代理人の後見開始は、消滅の事由だから", correct: true },
        { text: "代理人の能力が下がっても、消滅しないから", correct: false },
        { text: "消滅するのは、本人の死亡だけだから", correct: false },
      ],
      explanation:
        "その通り(111条1項2号)。",
    },
    {
      segments: [
        "制限行為能力者が代理人としてした行為は、",
        "行為能力の制限を理由として、常に取り消すことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "代理行為は、原則として取り消せないから", correct: true },
        { text: "代理行為は、能力の制限で常に無効になるから", correct: false },
        { text: "制限行為能力者は、代理人になれないから", correct: false },
      ],
      explanation:
        "誤り。原則として取り消せません(102条)。",
    },
  ],
};
