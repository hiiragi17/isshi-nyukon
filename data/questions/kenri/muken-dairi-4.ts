import type { Question } from "@/types";

/** q559 無権代理人の責任と追認の相手方(民法113条・117条)。Issue #1196 */
export const mukenDairi4: Question = {
  id: "q559",
  topicId: "q3",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q559 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "無権代理人の責任と追認の相手方",
  law: "民法113条・117条",
  scenario:
    "代理権のないBが、Aの代理人としてCと契約をした場合に関して、次の記述を判定せよ。",
  lesson: [
    "追認の相手方。追認やその拒絶は、相手方に対してしなければ対抗できない。ただし相手方がその事実を知ったときは別(113条2項)。",
    "無権代理人の責任。自己の代理権を証明するか本人の追認を得たときを除き、相手方の選択で履行か損害賠償の責任を負う。相手方が知っていたとき、過失で知らなかったとき(代理人が自ら代理権がないと知っていた場合を除く)、代理人が制限行為能力者のときは負わない(117条)。",
  ],
  choices: [
    {
      segments: [
        "Aの追認の拒絶は、Cに対してしなければ、Cがその事実を知った場合を除き、Cに対抗することができない。",
      ],
      correct: true,
      reasons: [
        { text: "相手方に対してしなければ対抗できないから", correct: true },
        { text: "追認の拒絶は、常にBに対してするから", correct: false },
        { text: "追認の拒絶は、裁判所に対してするから", correct: false },
      ],
      explanation:
        "その通り(113条2項)。",
    },
    {
      segments: [
        "Cが、Bに代理権がないことを知っていた場合でも、",
        "Bは、Cの選択に従い、履行又は損害賠償の責任を負う。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相手方が知っていたときは、責任を負わないから", correct: true },
        { text: "無権代理人は、どんな場合も責任を負わないから", correct: false },
        { text: "責任を負うのは、本人Aだから", correct: false },
      ],
      explanation:
        "誤り。Cが知っていたときは、117条1項は適用されません(117条2項1号)。",
    },
    {
      segments: [
        "Cが過失によってBに代理権がないことを知らなかった場合、",
        "Bが自分に代理権がないことを知っていたときでも、Bは責任を負わない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "Bが知っていたときは、責任を免れないから", correct: true },
        { text: "過失があれば、常に責任を負わないから", correct: false },
        { text: "過失は、責任に影響しないから", correct: false },
      ],
      explanation:
        "誤り。Bが代理権のないことを知っていたときは、責任を負います(117条2項2号ただし書)。",
    },
    {
      segments: [
        "Bが行為能力の制限を受けていた場合でも、",
        "Bは、代理権を証明できず追認も得られなければ、履行又は損害賠償の責任を負う。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "制限行為能力者の無権代理人は、責任を負わないから", correct: true },
        { text: "行為能力は、責任に関係がないから", correct: false },
        { text: "責任を負うのは、Bの法定代理人だから", correct: false },
      ],
      explanation:
        "誤り。代理人が行為能力の制限を受けていたときは、117条1項は適用されません(117条2項3号)。",
    },
  ],
};
