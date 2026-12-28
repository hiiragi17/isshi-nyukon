import type { Question } from "@/types";

/** q356 債権譲渡と債務者の保護(民法466条・466条の2・468条・469条)。Issue #848 */
export const saikenJouto2: Question = {
  id: "q356",
  topicId: "q60",
  addedAt: "2026-12-28",
  verified: false,
  source: {
    level: "unverified",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と見比べて作問した(AIの下書き照合。人は確認していない)。kenri-verification.md q356 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "unchecked",
  },
  category: "権利関係(民法)",
  topic: "債権譲渡と債務者の保護",
  law: "民法466条・466条の2・468条・469条",
  scenario:
    "Aは、Bに対する金銭債権をCに譲渡した。AB間の契約には、この債権の譲渡を禁止する特約がある場合とない場合がある。",
  lesson: [
    "譲渡制限特約。特約があっても譲渡は有効(466条2項)。特約を知り、又は重大な過失で知らない譲受人には、債務者は履行を拒める(3項)。ただし、債務者が履行せず、譲受人などが相当の期間を定めて譲渡人への履行を催告し、期間内に履行がないときは拒めない(4項)。金銭債権なら、債務者は全額を供託できる(466条の2第1項)。",
    "債務者の抗弁と相殺。債務者は、対抗要件が備わる時までに譲渡人に対して生じた事由を、譲受人に主張できる(468条1項)。対抗要件が備わる前に取得した譲渡人への債権で、相殺もできる(469条1項)。",
  ],
  choices: [
    {
      segments: [
        "譲渡を禁止する特約があることをCが知っていた場合、Bは、Cに対して、債務の履行を拒むことができる。",
      ],
      correct: true,
      reasons: [
        { text: "特約を知っている譲受人には、債務者は履行を拒めるから", correct: true },
        { text: "特約があると、譲渡そのものが無効になるから", correct: false },
        { text: "知っている譲受人にも、債務者は支払を拒めないから", correct: false },
      ],
      explanation:
        "その通り。悪意の譲受人には支払を断れます(民法466条3項)。",
    },
    {
      segments: [
        "譲渡を禁止する特約がある場合、Bは、その債権の全額に相当する金銭を供託することができる。",
      ],
      correct: true,
      reasons: [
        { text: "譲渡制限のある金銭債権が譲渡されたときは、債務者は全額を供託できるから", correct: true },
        { text: "供託できるのは、債権者が分からない場合に限られるから", correct: false },
        { text: "供託するには、譲受人の同意が必要だから", correct: false },
      ],
      explanation:
        "その通り。誰に払うか迷う債務者を守る仕組みです(民法466条の2第1項)。",
    },
    {
      segments: [
        "Bは、対抗要件が備わる時までにAに対して生じた事由をもって、Cに対抗することができる。",
      ],
      correct: true,
      reasons: [
        { text: "対抗要件具備時までに譲渡人に生じた事由は、譲受人に主張できるから", correct: true },
        { text: "譲渡があると、譲渡人への抗弁はすべて失われるから", correct: false },
        { text: "譲渡の後に生じた事由も、いつまでも主張できるから", correct: false },
      ],
      explanation:
        "その通り。譲渡で債務者の立場が悪くならないようにします(民法468条1項)。",
    },
    {
      segments: [
        "Bが、対抗要件が備わる前にAに対する債権を取得していた場合でも、",
        "Bは、その債権による相殺をもってCに対抗することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "対抗要件が備わる前に取得した債権なら、相殺で対抗できるから", correct: true },
        { text: "債権が譲渡されると、相殺は一切できなくなるから", correct: false },
        { text: "相殺するには、譲受人の承諾が必要だから", correct: false },
      ],
      explanation:
        "誤り。先に持っていた債権なら相殺できます(民法469条1項)。",
    },
  ],
};
