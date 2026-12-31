import type { Question } from "@/types";

/** q515 債権譲渡(預貯金債権と相殺)(民法466条の3・466条の5・469条)。Issue #1096 */
export const saikenJouto4: Question = {
  id: "q515",
  topicId: "q60",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q515 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "債権譲渡(預貯金債権と相殺)",
  law: "民法466条の3・466条の5・469条",
  scenario:
    "債権の譲渡と債務者の保護について、次の記述を判定せよ。",
  lesson: [
    "譲渡制限。譲渡人が破産したときは、金銭債権の全額を譲り受けて対抗できる者は、特約を知っていても、債務者に供託させることができる(466条の3)。預貯金債権の特約は、悪意・重過失の第三者に対抗できる(466条の5第1項)。",
    "相殺。対抗要件を備える前に取得した債権で相殺できる。後で取得した債権でも、備える前の原因に基づくものは相殺できる(469条1項・2項)。",
  ],
  choices: [
    {
      segments: [
        "預貯金債権についてした譲渡制限の意思表示は、その意思表示がされたことを知り、又は重大な過失によって知らなかった譲受人に対抗することができる。",
      ],
      correct: true,
      reasons: [
        { text: "預貯金債権の特約は、悪意や重過失の譲受人に対抗できるから", correct: true },
        { text: "預貯金債権の特約は、誰にも対抗できないから", correct: false },
        { text: "特約があると、譲渡は常に全員に無効だから", correct: false },
      ],
      explanation:
        "その通り(466条の5第1項)。",
    },
    {
      segments: [
        "債務者は、対抗要件具備時より前に取得した譲渡人に対する債権による相殺をもって、譲受人に対抗することができる。",
      ],
      correct: true,
      reasons: [
        { text: "前に取得した債権は、相殺に使えるから", correct: true },
        { text: "譲渡されると、相殺はできなくなるから", correct: false },
        { text: "相殺には、譲受人の同意が必要だから", correct: false },
      ],
      explanation:
        "その通り(469条1項)。",
    },
    {
      segments: [
        "譲渡制限の意思表示がされた金銭債権の全額を譲り受けて第三者に対抗できる譲受人は、譲渡人について破産手続開始の決定があったときは、特約を知っていても、債務者に全額の供託をさせることができる。",
      ],
      correct: true,
      reasons: [
        { text: "譲渡人の破産では、供託を請求できるから", correct: true },
        { text: "悪意の譲受人は、何も請求できないから", correct: false },
        { text: "供託の請求は、譲渡人だけができるから", correct: false },
      ],
      explanation:
        "その通り(466条の3)。",
    },
    {
      segments: [
        "債務者が対抗要件具備時より後に取得した譲渡人に対する債権は、対抗要件具備時より前の原因に基づいて生じたものであっても、",
        "譲受人に対して相殺をもって対抗することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "前の原因に基づく債権は、相殺できるから", correct: true },
        { text: "後に取得した債権は、すべて相殺できないから", correct: false },
        { text: "相殺は、対抗要件と関係なくできないから", correct: false },
      ],
      explanation:
        "誤り。相殺できます(他人の債権を後で取得した場合は別。469条2項1号)。",
    },
  ],
};
