import type { Question } from "@/types";

/** q555 詐欺・強迫(取消し後に保護される第三者)(民法96条)。Issue #1196 */
export const sagiKyouhaku4: Question = {
  id: "q555",
  topicId: "q2",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q555 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "詐欺・強迫(取消し後に保護される第三者)",
  law: "民法96条",
  scenario:
    "Aが自分の所有する甲土地をBに売り、Bがこれを事情を知らず過失もないDに転売した場合などに関して、次の記述を判定せよ。",
  lesson: [
    "第三者の詐欺。相手方がその事実を知り、又は知ることができたときに限り取り消せる(96条2項)。",
    "第三者の保護。詐欺による取消しは、善意でかつ過失がない第三者に対抗できない(96条3項)。強迫には、この規定がない。",
  ],
  choices: [
    {
      segments: [
        "AがBの詐欺を理由に売買の意思表示を取り消した場合、",
        "Aは、取消し前に甲土地を買い受けた善意無過失のDに、取消しを対抗することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "詐欺の取消しは、善意無過失の第三者に対抗できないから", correct: true },
        { text: "取消しは、どの第三者にも対抗できるから", correct: false },
        { text: "Dは、転得者なので第三者に当たらないから", correct: false },
      ],
      explanation:
        "誤り。善意無過失の第三者には対抗できません(96条3項)。",
    },
    {
      segments: [
        "AがBの強迫を理由に売買の意思表示を取り消した場合、",
        "Aは、取消し前に甲土地を買い受けた善意無過失のDに、取消しを対抗することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "強迫には、善意無過失の第三者を保護する規定がないから", correct: true },
        { text: "強迫でも、善意無過失の第三者は保護されるから", correct: false },
        { text: "強迫による意思表示は、取り消せないから", correct: false },
      ],
      explanation:
        "誤り。強迫による取消しは、善意無過失の第三者にも対抗できます(96条3項は詐欺の規定)。",
    },
    {
      segments: [
        "CがAをだまして甲土地をBに売らせた場合、Bがその詐欺の事実を知ることができたときは、Aは、意思表示を取り消すことができる。",
      ],
      correct: true,
      reasons: [
        { text: "相手方が知ることができたから", correct: true },
        { text: "第三者の詐欺は、常に取り消せないから", correct: false },
        { text: "Bが実際に知っていなければ、取り消せないから", correct: false },
      ],
      explanation:
        "その通り(96条2項)。",
    },
    {
      segments: [
        "AがBにだまされて甲土地を売った場合でも、",
        "Aに重大な過失があったときは、詐欺を理由に取り消すことはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "詐欺の取消しに、過失の有無の要件はないから", correct: true },
        { text: "重大な過失があれば、当然に無効になるから", correct: false },
        { text: "取消しができるのは、裁判で認められた場合だけだから", correct: false },
      ],
      explanation:
        "誤り。96条1項は、詐欺の取消しに表意者の無過失を求めていません。",
    },
  ],
};
