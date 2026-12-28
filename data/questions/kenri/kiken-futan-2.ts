import type { Question } from "@/types";

/** q357 同時履行の抗弁と危険の移転(民法533条・536条・567条)。Issue #848 */
export const kikenFutan2: Question = {
  id: "q357",
  topicId: "q61",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「#992はtrueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q357 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版が試験の法令基準日(2026-04-01)時点で施行されている版である。",
  },
  category: "権利関係(民法)",
  topic: "同時履行の抗弁と危険の移転",
  law: "民法533条・536条・567条",
  scenario:
    "Aは、Bに甲建物を売る。引渡しと代金の支払は、同じ日にすると定めることもある。",
  lesson: [
    "同時履行。相手が債務の履行を提供するまで、自分の債務の履行を拒める。債務の履行に代わる損害賠償の債務も含む。相手の債務が弁済期にないときは拒めない(533条)。",
    "危険の負担。債権者の責任で履行できなくなったら、反対給付を拒めない。債務者は、債務を免れて得た利益を返す(536条2項)。売主が契約に適合する物を提供したのに買主が受領を拒んだ後の、双方に責任のない滅失は、買主が代金を拒めない(567条2項)。",
  ],
  choices: [
    {
      segments: [
        "代金の支払期日がAの引渡しの期日より先と定められている場合でも、",
        "Bは、Aが引渡しの提供をするまで、代金の支払を拒むことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相手の債務が弁済期にないときは、同時履行の抗弁は使えないから", correct: true },
        { text: "双務契約では、期日に関係なく、いつでも支払を拒めるから", correct: false },
        { text: "先に払う約束は、無効になるから", correct: false },
      ],
      explanation:
        "誤り。相手の債務がまだ期日でなければ、先に払う必要があります(民法533条ただし書)。",
    },
    {
      segments: [
        "Aの引渡しの債務が履行に代わる損害賠償の債務となった場合、Bは、Aがその賠償の履行を提供するまで、原則として、自己の代金債務の履行を拒むことができる。",
      ],
      correct: true,
      reasons: [
        { text: "履行に代わる損害賠償の債務も、同時履行の関係に含まれるから", correct: true },
        { text: "損害賠償の債務になると、同時履行の関係はなくなるから", correct: false },
        { text: "代金を先に払わなければ、賠償は請求できないから", correct: false },
      ],
      explanation:
        "その通り。賠償に変わっても同時履行です(民法533条)。",
    },
    {
      segments: [
        "Bの責めに帰すべき事由によって引渡しができなくなり、Aが債務を免れたことで利益を得たときでも、",
        "Aは、その利益をBに償還する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "債務を免れて得た利益は、債権者に償還しなければならないから", correct: true },
        { text: "債権者に責任があるので、利益はすべて債務者のものになるから", correct: false },
        { text: "利益を返すと、代金も請求できなくなるから", correct: false },
      ],
      explanation:
        "誤り。代金は受け取れますが、浮いた利益は返します(民法536条2項後段)。",
    },
    {
      segments: [
        "Aが契約に適合する建物の引渡しを提供したのにBが受領を拒み、その後に双方の責めに帰することができない事由で建物が滅失した場合、",
        "Bは、代金の支払を拒むことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "受領を拒んだ後の滅失では、買主は代金の支払を拒めないから", correct: true },
        { text: "引渡しが終わっていない以上、危険は必ず売主が負うから", correct: false },
        { text: "双方に責任がなければ、代金はいつでも拒めるから", correct: false },
      ],
      explanation:
        "誤り。受け取りを拒んだ後の危険は買主が負います(民法567条2項)。",
    },
  ],
};
