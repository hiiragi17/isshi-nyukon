import type { Question } from "@/types";

/** q348 詐害行為取消請求の範囲と効力(民法424条・424条の7・424条の8・425条)。Issue #848 */
export const sagaiKoui2: Question = {
  id: "q348",
  topicId: "q271",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「Trueにしてレビュー通ったらマージして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q348 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "詐害行為取消請求の範囲と効力",
  law: "民法424条・424条の7・424条の8・425条",
  scenario:
    "債権者Aは、債務者BがCとの間でした行為について、詐害行為取消請求をしようとしている。",
  lesson: [
    "対象と被告。財産権を目的としない行為には使えない(424条2項)。受益者に対する訴えの被告は受益者、転得者に対する訴えの被告は転得者。債務者には、遅滞なく訴訟告知をする(424条の7)。",
    "範囲と効力。目的が可分なら、自分の債権の額の限度でだけ取消しを請求できる(424条の8)。認容する確定判決は、債務者と全ての債権者にも効力がある(425条)。",
  ],
  choices: [
    {
      segments: [
        "Bがした行為が財産権を目的としないものであっても、",
        "Aは、詐害行為取消請求をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "詐害行為取消請求は、財産権を目的としない行為には適用されないから", correct: true },
        { text: "債権者を害する行為であれば、種類を問わず取り消せるから", correct: false },
        { text: "財産権を目的としない行為は、裁判外の意思表示で取り消すから", correct: false },
      ],
      explanation:
        "誤り。身分に関する行為のように財産権が目的でないものは、対象外です(民法424条2項)。",
    },
    {
      segments: [
        "Bがした行為の目的が可分であるときは、Aは、自己の債権の額の限度においてのみ、その取消しを請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "目的が可分のときは、自己の債権の額の限度でのみ取消しを請求できるから", correct: true },
        { text: "取消しは、常に行為の全部について請求しなければならないから", correct: false },
        { text: "取消しの範囲は、全ての債権者の債権の合計額になるから", correct: false },
      ],
      explanation:
        "その通り。分けられるものは、自分の債権の額までです(民法424条の8第1項)。",
    },
    {
      segments: [
        "AがCに対する詐害行為取消請求の訴えを起こす場合、",
        "被告はBである。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "受益者に対する詐害行為取消請求の訴えは、受益者を被告とするから", correct: true },
        { text: "債務者のした行為なので、被告は債務者に限られるから", correct: false },
        { text: "被告は、債務者と受益者の両方でなければならないから", correct: false },
      ],
      explanation:
        "誤り。被告は受益者Cです。Bには訴訟告知をします(民法424条の7)。",
    },
    {
      segments: [
        "Aの請求を認容する確定判決は、",
        "Bに対しては、その効力を有しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "認容する確定判決は、債務者と全ての債権者にも効力を有するから", correct: true },
        { text: "判決の効力は、訴えの当事者だけに及ぶのが例外なく原則だから", correct: false },
        { text: "債務者は被告でないので、判決の効力が及ぶことはないから", correct: false },
      ],
      explanation:
        "誤り。被告でない債務者にも、判決の効力が及びます(民法425条)。",
    },
  ],
};
