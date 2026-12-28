import type { Question } from "@/types";

/** q363 債務引受の抗弁・求償・担保(民法470条〜472条の4)。Issue #848 */
export const saimuHikiuke2: Question = {
  id: "q363",
  topicId: "q206",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「#998はtrueにしてレビューが通ったらマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q363 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "債務引受の抗弁・求償・担保",
  law: "民法470条〜472条の4",
  scenario:
    "BはAに金銭債務を負っている。CがこのBの債務を引き受ける。",
  lesson: [
    "併存的債務引受。債務者と引受人の契約でもでき、債権者が引受人に承諾した時に効力が生じる(470条3項)。引受人は、効力が生じた時に債務者が主張できた抗弁を主張できる(471条1項)。",
    "免責的債務引受。引受人は債務者への求償権を取得しない(472条の3)。債権者は担保権を引受人の債務に移せる。引受人以外が設定した担保は、その承諾が必要(472条の4第1項)。",
  ],
  choices: [
    {
      segments: [
        "併存的債務引受をBとCとの契約でするときは、その引受けは、AがCに対して承諾をした時に効力を生ずる。",
      ],
      correct: true,
      reasons: [
        { text: "債務者と引受人の契約では、債権者の引受人への承諾が効力発生の要件だから", correct: true },
        { text: "債務者と引受人の契約だけで、直ちに効力が生じるから", correct: false },
        { text: "債務者と引受人の契約では、併存的債務引受はできないから", correct: false },
      ],
      explanation:
        "その通り。債権者の承諾で効力が生じます(民法470条3項)。",
    },
    {
      segments: [
        "併存的債務引受をしたCは、その効力が生じた時にBが主張することができた抗弁をもって、Aに対抗することができる。",
      ],
      correct: true,
      reasons: [
        { text: "引受人は、効力発生時の債務者の抗弁を主張できるから", correct: true },
        { text: "引受人は、債務者の抗弁を一切主張できないから", correct: false },
        { text: "主張できるのは、引受けの後に生じた抗弁だけだから", correct: false },
      ],
      explanation:
        "その通り。Bが言えたことはCも言えます(民法471条1項)。",
    },
    {
      segments: [
        "免責的債務引受をしたCがAに弁済した場合、",
        "Cは、Bに対して求償権を取得する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "免責的債務引受の引受人は、債務者への求償権を取得しないから", correct: true },
        { text: "引受人は、常に保証人と同じ求償権を持つから", correct: false },
        { text: "求償できるのは、債権者が承諾した場合だから", correct: false },
      ],
      explanation:
        "誤り。債務を引き取った以上、求償はできません(民法472条の3)。",
    },
    {
      segments: [
        "免責的債務引受の場合、Aは、Bの債務の担保として設定された担保権を引受人の債務に移すことができるが、引受人以外の者が設定した担保については、その者の承諾を得なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "引受人以外の者が設定した担保の移転には、その承諾が必要だから", correct: true },
        { text: "担保権は、引受けによって当然にすべて移るから", correct: false },
        { text: "担保権は、引受けがあれば必ず消滅し、移せないから", correct: false },
      ],
      explanation:
        "その通り。他人の担保は、本人の承諾がないと移せません(民法472条の4第1項)。",
    },
  ],
};
