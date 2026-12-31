import type { Question } from "@/types";

/** q536 配偶者短期居住権(死亡・原状回復・修繕)(民法1040条・1041条)。Issue #1096 */
export const haiguushaTankiKyojuu4: Question = {
  id: "q536",
  topicId: "q334",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q536 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "配偶者短期居住権(死亡・原状回復・修繕)",
  law: "民法1040条・1041条",
  scenario:
    "Aの死亡により、配偶者Bが甲建物について配偶者短期居住権を取得した場合について、次の記述を判定せよ。",
  lesson: [
    "準用。配偶者の死亡による終了、譲渡の禁止、修繕などの規定は、短期居住権にも準用される(1041条)。",
    "返還。消滅したら建物を返還する。相続開始後に附属させた物の収去や損傷の原状回復は、使用貸借・賃貸借の規定を準用(1040条)。",
  ],
  choices: [
    {
      segments: [
        "配偶者短期居住権は、Bの死亡によって終了する。",
      ],
      correct: true,
      reasons: [
        { text: "配偶者の死亡で終了するから", correct: true },
        { text: "相続人が承継するから", correct: false },
        { text: "建物の所有者の承諾で消滅するから", correct: false },
      ],
      explanation:
        "その通り(1041条・597条3項)。",
    },
    {
      segments: [
        "Bは、相続開始の後に甲建物に生じた損傷がある場合、返還に際し、原則としてその損傷を原状に復する義務を負う(通常の使用収益による損耗及び経年変化を除き、Bの責めに帰することができない事由によるものではないとする)。",
      ],
      correct: true,
      reasons: [
        { text: "相続開始後の損傷は、原状回復が必要だから", correct: true },
        { text: "配偶者は、原状回復の義務を負わないから", correct: false },
        { text: "所有者が、すべて負担するから", correct: false },
      ],
      explanation:
        "その通り(1040条2項・621条)。",
    },
    {
      segments: [
        "Bは、配偶者短期居住権を、第三者に譲渡することができない。",
      ],
      correct: true,
      reasons: [
        { text: "短期居住権は、譲渡できないから", correct: true },
        { text: "承諾があれば、譲渡できるから", correct: false },
        { text: "自由に譲渡できるから", correct: false },
      ],
      explanation:
        "その通り(1041条・1032条2項)。",
    },
    {
      segments: [
        "甲建物の使用及び収益に必要な修繕が必要となった場合でも、",
        "Bは、自ら修繕をすることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "配偶者は、必要な修繕ができるから", correct: true },
        { text: "修繕は、所有者だけができるから", correct: false },
        { text: "修繕には、家庭裁判所の許可が要るから", correct: false },
      ],
      explanation:
        "誤り。配偶者は必要な修繕をすることができます(1041条・1033条1項)。",
    },
  ],
};
