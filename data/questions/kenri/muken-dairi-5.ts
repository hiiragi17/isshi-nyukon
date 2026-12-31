import type { Question } from "@/types";

/** q617 無権代理(取消しと追認の拒絶)(民法113条・115条・117条)。Issue #1196 */
export const mukenDairi5: Question = {
  id: "q617",
  topicId: "q3",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q617 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "無権代理(取消しと追認の拒絶)",
  law: "民法113条・115条・117条",
  scenario:
    "Bが、代理権がないのにAの代理人としてCと契約した場合に関して、次の記述を判定せよ。",
  lesson: [
    "効果。本人の追認がなければ本人に効力を生じない。追認や拒絶は相手方にしないと対抗できないが、相手方が知ったときは別(113条)。",
    "相手方の手段。追認がない間は、相手方は取り消せる。ただし契約の時に代理権がないと知っていたときは別(115条)。無権代理人は履行か損害賠償の責任(117条)。",
  ],
  choices: [
    {
      segments: [
        "Aが追認又はその拒絶をしても、Cに対してしなければ、Cがその事実を知らない限り、Cに対抗することができない。",
      ],
      correct: true,
      reasons: [
        { text: "相手方への意思表示か相手方の認識が必要だから", correct: true },
        { text: "Bに伝えれば足りるから", correct: false },
        { text: "意思表示は不要だから", correct: false },
      ],
      explanation:
        "その通り(113条2項)。",
    },
    {
      segments: [
        "Cは、契約の時にBに代理権がないことを知らなかったときは、Aが追認をしない間、契約を取り消すことができる。",
      ],
      correct: true,
      reasons: [
        { text: "善意の相手方に取消権があるから", correct: true },
        { text: "追認の前後を問わず取り消せるから", correct: false },
        { text: "悪意でも取り消せるから", correct: false },
      ],
      explanation:
        "その通り(115条)。",
    },
    {
      segments: [
        "Bが自己の代理権を証明できず、Aの追認も得られなかったときは、Bは、Cの選択に従い、Cに対して履行又は損害賠償の責任を負う(Bに適用除外の事情はないものとする)。",
      ],
      correct: true,
      reasons: [
        { text: "無権代理人の責任が生じるから", correct: true },
        { text: "責任を負うのは本人だから", correct: false },
        { text: "損害賠償だけだから", correct: false },
      ],
      explanation:
        "その通り(117条1項)。",
    },
    {
      segments: [
        "Cが、契約の時にBに代理権がないことを知っていた場合、",
        "Cは、Aが追認をしない間は、契約を取り消すことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "悪意の相手方は取り消せないから", correct: true },
        { text: "追認がない間は誰でも取り消せるから", correct: false },
        { text: "知っていても取り消せるから", correct: false },
      ],
      explanation:
        "誤り。契約の時に知っていたときは、取り消せません(115条ただし書)。",
    },
  ],
};
