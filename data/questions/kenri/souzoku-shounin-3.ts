import type { Question } from "@/types";

/** q469 相続の承認と放棄(承認・放棄の効果)(民法920条・922条・923条・939条)。Issue #1096 */
export const souzokuShounin3: Question = {
  id: "q469",
  topicId: "q213",
  addedAt: "2026-12-30",
  verified: false,
  source: {
    level: "unverified",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と見比べて作問した(AIの下書き照合。人は確認していない)。kenri-verification.md q469 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "unchecked",
  },
  category: "権利関係(民法)",
  topic: "相続の承認と放棄(承認・放棄の効果)",
  law: "民法920条・922条・923条・939条",
  scenario:
    "相続の承認と放棄の効果について、次の記述を判定せよ。",
  lesson: [
    "承認。単純承認をすると、無限に被相続人の権利義務を承継する(920条)。限定承認は、相続で得た財産の限度でのみ債務と遺贈を弁済する留保を付けた承認(922条)。",
    "手続と放棄。相続人が数人いれば、限定承認は全員が共同でしなければならない(923条)。放棄をした者は、その相続では初めから相続人でなかったものとみなす(939条)。",
  ],
  choices: [
    {
      segments: [
        "相続人は、単純承認をしたときは、無限に被相続人の権利義務を承継する。",
      ],
      correct: true,
      reasons: [
        { text: "単純承認をすると、無限に権利義務を承継するから", correct: true },
        { text: "単純承認でも、得た財産の限度でしか責任を負わないから", correct: false },
        { text: "承継するのは、権利だけで義務は含まないから", correct: false },
      ],
      explanation:
        "その通り(920条)。",
    },
    {
      segments: [
        "相続人が数人あるときでも、限定承認は、",
        "各相続人が単独ですることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "限定承認は、共同相続人全員が共同でしかできないから", correct: true },
        { text: "限定承認は、相続人が数人いるとできないから", correct: false },
        { text: "限定承認は、相続分の多い者が代表でするから", correct: false },
      ],
      explanation:
        "誤り。全員が共同でします(923条)。",
    },
    {
      segments: [
        "限定承認をした相続人は、被相続人の債務を、",
        "自己の固有の財産をもっても全部弁済しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相続で得た財産の限度でのみ弁済すればよいから", correct: true },
        { text: "限定承認をすると、債務を一切弁済しなくてよいから", correct: false },
        { text: "債務の半分だけを弁済すればよいから", correct: false },
      ],
      explanation:
        "誤り。相続財産の限度です(922条)。",
    },
    {
      segments: [
        "相続の放棄をした者は、その相続に関しては、",
        "放棄をした時から相続人でなかったものとみなされる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "放棄すると、初めから相続人でなかったことになるから", correct: true },
        { text: "放棄しても、相続人の地位はなくならないから", correct: false },
        { text: "放棄の効果は、債権者の同意があって生じるから", correct: false },
      ],
      explanation:
        "誤り。初めからです(939条)。",
    },
  ],
};
