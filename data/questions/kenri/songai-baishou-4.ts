import type { Question } from "@/types";

/** q535 損害賠償の範囲と中間利息(民法415条・416条・417条の2)。Issue #1096 */
export const songaiBaishou4: Question = {
  id: "q535",
  topicId: "q332",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q535 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "損害賠償の範囲と中間利息",
  law: "民法415条・416条・417条の2",
  scenario:
    "Bが契約上の債務を履行しない場合などのAの損害賠償請求について、次の記述を判定せよ。",
  lesson: [
    "範囲。通常生ずべき損害の賠償が目的。特別の事情による損害は、当事者が事情を予見すべきであったときに請求できる(416条)。",
    "中間利息と帰責事由。将来の利益の利息相当額を控除するときは、請求権が生じた時点の法定利率による(417条の2)。債務者の責めに帰することができない事由によるときは、賠償の責任を負わない(415条1項ただし書)。",
  ],
  choices: [
    {
      segments: [
        "債務の不履行に対する損害賠償の請求は、これによって通常生ずべき損害の賠償をさせることを目的とする。",
      ],
      correct: true,
      reasons: [
        { text: "通常損害の賠償が目的だから", correct: true },
        { text: "あらゆる損害を賠償させるためだから", correct: false },
        { text: "特別損害だけを対象とするから", correct: false },
      ],
      explanation:
        "その通り(416条1項)。",
    },
    {
      segments: [
        "将来において取得すべき利益の損害賠償額を定めるときに、利息相当額を控除する場合は、損害賠償の請求権が生じた時点の法定利率による。",
      ],
      correct: true,
      reasons: [
        { text: "請求権が生じた時の利率だから", correct: true },
        { text: "利益を取得すべき時の利率だから", correct: false },
        { text: "当事者が自由に決めるから", correct: false },
      ],
      explanation:
        "その通り(417条の2第1項)。",
    },
    {
      segments: [
        "契約から生じた債務について、債務の不履行による契約の解除権が発生したときは、Aは、履行に代わる損害賠償を請求することができる(415条1項の要件を満たすものとする)。",
      ],
      correct: true,
      reasons: [
        { text: "解除権の発生で、填補賠償を請求できるから", correct: true },
        { text: "解除するまで、請求できないから", correct: false },
        { text: "解除すると、請求できなくなるから", correct: false },
      ],
      explanation:
        "その通り(415条2項3号)。",
    },
    {
      segments: [
        "債務の不履行が、契約その他の発生原因及び取引上の社会通念に照らしてBの責めに帰することができない事由によるものであるときでも、",
        "Bは、損害賠償の責任を負う。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "責めに帰せない事由があれば、責任を負わないから", correct: true },
        { text: "不履行があれば、必ず責任を負うから", correct: false },
        { text: "過失は、賠償に関係ないから", correct: false },
      ],
      explanation:
        "誤り。この場合、Bは賠償の責任を負いません(415条1項ただし書)。",
    },
  ],
};
