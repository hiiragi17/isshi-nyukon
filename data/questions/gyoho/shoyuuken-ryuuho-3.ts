import type { Question } from "@/types";

/** q423 8種制限(所有権留保・譲渡担保の禁止)(宅建業法43条・78条2項)。Issue #848 */
export const shoyuukenRyuuho3: Question = {
  id: "q423",
  topicId: "q76",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q423 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "8種制限(所有権留保・譲渡担保の禁止)",
  law: "宅建業法43条・78条2項",
  scenario:
    "宅建業者Aが自ら売主として、宅地を割賦販売する場合に関する次の記述を判定せよ。なお、特に断りのない限り、買主Bは宅建業者でないものとする。",
  lesson: [
    "所有権留保の禁止。引渡しまでに登記などの義務を履行する。代金の10分の3を超える支払を受けていないときは、超える支払を受けるまででよい。買主に担保や保証人の見込みがないときは、この限りでない(43条1項)。",
    "譲渡担保の禁止と適用除外。引渡し後に10分の3を超える支払を受けたら、担保目的で譲り受けられない(43条2項)。業者間の取引には適用しない(78条2項)。",
  ],
  choices: [
    {
      segments: [
        "Aは、引渡しまでに代金の額の10分の3を超える支払を受けていないときは、原則として、10分の3を超える支払を受けるまでに、登記その他引渡し以外の売主の義務を履行しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "受領額が10分の3を超えるまでは、猶予されるから", correct: true },
        { text: "引渡しまでに、必ず登記を移さなければならないから", correct: false },
        { text: "代金を全部受け取るまで、登記を移さなくてよいから", correct: false },
      ],
      explanation:
        "その通り(43条1項)。",
    },
    {
      segments: [
        "Bが、所有権の登記をした後の代金債務を担保する抵当権の登記などを申請する見込みも、保証人を立てる見込みもないときは、Aは、43条1項の義務を負わない。",
      ],
      correct: true,
      reasons: [
        { text: "担保の見込みがないときは、例外とされているから", correct: true },
        { text: "例外は、定められていないから", correct: false },
        { text: "例外になるのは、代金が少額の場合だけだから", correct: false },
      ],
      explanation:
        "その通り(43条1項ただし書)。",
    },
    {
      segments: [
        "Aは、宅地をBに引き渡し、かつ、代金の額の10分の3を超える支払を受けた後は、担保の目的でその宅地を譲り受けてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "譲渡担保が禁止されているから", correct: true },
        { text: "引渡し後は、自由に担保にできるから", correct: false },
        { text: "禁止されるのは、引渡し前の担保だけだから", correct: false },
      ],
      explanation:
        "その通り(43条2項)。",
    },
    {
      segments: [
        "Aが、宅建業者である買主Cに宅地を割賦販売する場合にも、",
        "Aは、43条1項の登記などの義務を負う。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "業者間の取引には、43条が適用されないから", correct: true },
        { text: "業者間では、10分の5が基準になるから", correct: false },
        { text: "業者間では、書面で合意した場合にだけ適用されるから", correct: false },
      ],
      explanation:
        "誤り。適用されません(78条2項)。",
    },
  ],
};
