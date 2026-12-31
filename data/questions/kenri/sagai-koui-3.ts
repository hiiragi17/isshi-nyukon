import type { Question } from "@/types";

/** q472 詐害行為取消権(判決の効力と転得者)(民法424条の5・425条・425条の2)。Issue #1096 */
export const sagaiKoui3: Question = {
  id: "q472",
  topicId: "q271",
  addedAt: "2026-12-31",
  verified: false,
  source: {
    level: "unverified",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と見比べて作問した(AIの下書き照合。人は確認していない)。kenri-verification.md q472 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "unchecked",
  },
  category: "権利関係(民法)",
  topic: "詐害行為取消権(判決の効力と転得者)",
  law: "民法424条の5・425条・425条の2",
  scenario:
    "債権者Aが、債務者Bのした行為について詐害行為取消請求をする場合に関して、次の記述を判定せよ。その他の要件は満たしているものとする。",
  lesson: [
    "判決の効力と受益者。認容する確定判決は、債務者とその全ての債権者にも効力がある(425条)。財産の処分行為(債務の消滅に関する行為を除く)が取り消されたら、受益者はBに反対給付の返還を請求でき、返還が困難なら価額の償還を請求できる(425条の2)。",
    "転得者。受益者からの転得者には、転得の当時、債権者を害すると知っていたときに請求できる。さらに先の転得者には、その者と前の全ての転得者がそれぞれ知っていたときに限る(424条の5)。",
  ],
  choices: [
    {
      segments: [
        "詐害行為取消請求を認容する確定判決は、Bの全ての債権者に対しても、その効力を有する。",
      ],
      correct: true,
      reasons: [
        { text: "認容判決は、債務者と全ての債権者に効力が及ぶから", correct: true },
        { text: "判決の効力は、訴えを起こしたAにしか及ばないから", correct: false },
        { text: "他の債権者には、判決に参加した場合だけ効力が及ぶから", correct: false },
      ],
      explanation:
        "その通り(425条)。",
    },
    {
      segments: [
        "受益者から財産を転得した者がいる場合、Aは、その転得者が",
        "債権者を害することを転得の当時知らなかったときでも、詐害行為取消請求をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "転得者には、転得の当時に知っていた場合に限り請求できるから", correct: true },
        { text: "転得者に対しては、どんな場合も請求できないから", correct: false },
        { text: "転得者には、重大な過失がなくても必ず請求できるから", correct: false },
      ],
      explanation:
        "誤り。知っていた場合に限ります(424条の5第1号)。",
    },
    {
      segments: [
        "Bの財産の処分行為(債務の消滅に関する行為を除く。)が取り消された場合、受益者は、Bに対し、",
        "その財産を取得するためにした反対給付の返還を請求することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "受益者は、反対給付の返還を債務者に請求できるから", correct: true },
        { text: "詐害行為をした受益者は、何も取り戻せないから", correct: false },
        { text: "返還を請求する相手は、訴えを起こしたAだから", correct: false },
      ],
      explanation:
        "誤り。請求できます(425条の2)。",
    },
    {
      segments: [
        "受益者からの転得者から更に転得した者に対しては、",
        "その者が知っていれば、前の転得者が知らなくても、詐害行為取消請求をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "前の全ての転得者も、それぞれ知っていた場合に限るから", correct: true },
        { text: "2番目以降の転得者には、一切請求できないから", correct: false },
        { text: "前の転得者だけが知っていれば、請求できるから", correct: false },
      ],
      explanation:
        "誤り。全員が知っていた場合に限ります(424条の5第2号)。",
    },
  ],
};
