import type { Question } from "@/types";

/** q414 相続と登記(共同相続・遺産分割・相続放棄)(民法898条・899条の2・909条・939条)。Issue #848 */
export const souzokuTouki3: Question = {
  id: "q414",
  topicId: "q22",
  addedAt: "2026-12-30",
  verified: false,
  source: {
    level: "unverified",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と見比べて作問した(AIの下書き照合。人は確認していない)。kenri-verification.md q414 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "unchecked",
  },
  category: "権利関係(民法)",
  topic: "相続と登記(共同相続・遺産分割・相続放棄)",
  law: "民法898条・899条の2・909条・939条",
  scenario:
    "Aが死亡し、相続人は子B及びCの2人である。相続財産である甲土地に関する次の記述を判定せよ。なお、遺言はないものとする。",
  lesson: [
    "共同相続。相続人が数人あるときは、相続財産は共有になる(898条)。放棄した者は、初めから相続人でなかったものとみなす(939条)。",
    "遺産分割。相続開始の時にさかのぼって効力を生ずるが、第三者の権利を害せない(909条)。法定相続分を超える部分は、対抗要件がなければ第三者に対抗できない(899条の2)。",
  ],
  choices: [
    {
      segments: [
        "遺産の分割がされる前は、甲土地は、B及びCの共有に属する。",
      ],
      correct: true,
      reasons: [
        { text: "相続人が数人なら、相続財産は共有になるから", correct: true },
        { text: "遺産分割までは、所有者がいないから", correct: false },
        { text: "年長の相続人が単独で所有するから", correct: false },
      ],
      explanation:
        "その通り(898条1項)。",
    },
    {
      segments: [
        "遺産の分割は、相続開始の時にさかのぼってその効力を生ずる。ただし、第三者の権利を害することはできない。",
      ],
      correct: true,
      reasons: [
        { text: "分割の効力は、相続開始の時にさかのぼるから", correct: true },
        { text: "分割の効力は、分割の時から将来に向かって生ずるから", correct: false },
        { text: "さかのぼる効力は、第三者の権利にも常に優先するから", correct: false },
      ],
      explanation:
        "その通り(909条)。",
    },
    {
      segments: [
        "Cが適法に相続の放棄をしたときは、Cは、その相続に関しては、初めから相続人とならなかったものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "放棄は、相続開始の時にさかのぼる扱いだから", correct: true },
        { text: "放棄の効力は、放棄の時から生ずるから", correct: false },
        { text: "放棄しても、相続人の地位は残るから", correct: false },
      ],
      explanation:
        "その通り(939条)。",
    },
    {
      segments: [
        "B・C間の遺産分割でBが甲土地の全部を取得した場合、Bは、",
        "法定相続分を超える部分についても、登記がなくても第三者に対抗することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "法定相続分を超える部分は、登記がなければ対抗できないから", correct: true },
        { text: "遺産分割は、さかのぼるので登記は不要だから", correct: false },
        { text: "全部について、登記がなければ対抗できないから", correct: false },
      ],
      explanation:
        "誤り。超える部分には登記が必要です(899条の2第1項)。",
    },
  ],
};
