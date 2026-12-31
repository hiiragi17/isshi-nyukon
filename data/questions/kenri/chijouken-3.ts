import type { Question } from "@/types";

/** q499 地上権(準用と消滅時の収去)(民法266条・267条・269条・269条の2)。Issue #1096 */
export const chijouken3: Question = {
  id: "q499",
  topicId: "q293",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q499 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "地上権(準用と消滅時の収去)",
  law: "民法266条・267条・269条・269条の2",
  scenario:
    "地上権について、次の記述を判定せよ。",
  lesson: [
    "地代と相隣関係。地代には、性質に反しない限り、賃貸借の規定を準用する(266条2項)。相隣関係の規定は、地上権者にも準用する(267条)。",
    "消滅と区分地上権。消滅の時、地上権者は原状に復して工作物や竹木を収去できる(269条1項)。地下や空間の地上権では、設定行為で土地の使用に制限を加えられる(269条の2第1項)。",
  ],
  choices: [
    {
      segments: [
        "地上権者が土地の所有者に定期の地代を支払う場合、地代については、地上権の規定で準用するもののほか、性質に反しない限り、賃貸借に関する規定が準用される。",
      ],
      correct: true,
      reasons: [
        { text: "地代には、賃貸借の規定が準用されるから", correct: true },
        { text: "地上権の地代には、他の規定は一切使えないから", correct: false },
        { text: "地代には、売買の規定が準用されるから", correct: false },
      ],
      explanation:
        "その通り(266条2項)。",
    },
    {
      segments: [
        "相隣関係に関する規定は、地上権者と土地の所有者との間にも準用される。",
      ],
      correct: true,
      reasons: [
        { text: "地上権者にも、相隣関係の規定が準用されるから", correct: true },
        { text: "相隣関係は、所有者どうしにしか使えないから", correct: false },
        { text: "地上権には、相隣関係の規定は適用されないから", correct: false },
      ],
      explanation:
        "その通り(267条)。",
    },
    {
      segments: [
        "地下を目的とする地上権を設定する場合、設定行為で、地上権の行使のためにその土地の使用に制限を加えることができる。",
      ],
      correct: true,
      reasons: [
        { text: "区分地上権では、土地の使用を制限できるから", correct: true },
        { text: "地下の地上権では、地表の利用を一切制限できないから", correct: false },
        { text: "使用の制限は、裁判所の許可がある場合だけだから", correct: false },
      ],
      explanation:
        "その通り(269条の2第1項)。",
    },
    {
      segments: [
        "地上権者は、その権利が消滅した時に、土地を原状に復して工作物及び竹木を",
        "収去することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "原状に復して、収去することができるから", correct: true },
        { text: "工作物は、当然に土地所有者のものになるから", correct: false },
        { text: "収去できるのは、竹木だけだから", correct: false },
      ],
      explanation:
        "誤り。収去できます(269条1項)。",
    },
  ],
};
