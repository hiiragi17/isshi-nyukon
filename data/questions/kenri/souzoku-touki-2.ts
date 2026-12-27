import type { Question } from "@/types";

/** q313 相続による承継と対抗要件(○1つ) */
export const souzokuTouki2: Question = {
  id: "q313",
  topicId: "q22",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #930)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにしていい」で verified: true にした。肢2は最判昭38.2.22、肢4は最判昭42.1.20 の判決原文を AI が取得して見比べた。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q313",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "相続と登記(共同相続・遺産分割・相続放棄)",
  law: "民法899条の2・939条",
  scenario: "Aが死亡し、子のBとCが相続人となった(法定相続分は各2分の1)。相続財産には甲土地がある。次の記述を判定せよ。",
  lesson: [
    "相続による権利の承継は、法定相続分を超える部分については、対抗要件がなければ第三者に対抗できない。",
    "法定相続分の範囲は、登記がなくても対抗できる(判例)。",
    "相続放棄をした者は、初めから相続人でなかったものとみなす。放棄の効果は、登記がなくても主張できる(判例)。",
  ],
  choices: [
    {
      segments: [
        "遺産分割により甲土地の全部を取得したBは、法定相続分を超える部分については、",
        "登記を備えなければ、第三者に対抗することができない。",
      ],
      correct: true,
      reasons: [
        {
          text: "法定相続分を超える部分は、対抗要件がなければ対抗できないから",
          correct: true,
        },
        {
          text: "遺産分割で取得した権利は、登記がなくてもすべて対抗できるから",
          correct: false,
        },
        {
          text: "遺産分割の効力は、登記をするまで当事者間でも生じないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(899条の2第1項)。",
    },
    {
      segments: [
        "Cが甲土地の全部について勝手にC名義の登記をしてDに売った場合、",
        "Bは、登記がなければ、自己の法定相続分である2分の1をDに対抗することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "法定相続分の範囲は、登記がなくても第三者に対抗できるから",
          correct: true,
        },
        {
          text: "相続した権利は、すべて登記がなければ対抗できないから",
          correct: false,
        },
        {
          text: "Cの登記を信じたDは、常に全部を取得するから",
          correct: false,
        },
      ],
      explanation:
        "誤り。法定相続分は登記なしで対抗できます(判例)。",
    },
    {
      segments: [
        "Cが相続の放棄をした場合、Cは、",
        "放棄をした時から将来に向かって相続人でなくなる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "放棄した者は、初めから相続人でなかったものとみなされるから",
          correct: true,
        },
        {
          text: "放棄の効力は、放棄の時から将来に向かって生じるから",
          correct: false,
        },
        {
          text: "放棄をしても、相続人の地位は失われないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。初めから相続人でなかったとみなされます(939条)。",
    },
    {
      segments: [
        "Cが相続の放棄をした後に、Cの債権者がCの持分があるものとして甲土地の持分を差し押さえた場合、",
        "Bは、登記がなければ、甲土地の全部の取得を差押債権者に対抗することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "放棄の効果は、登記がなくても第三者に対抗できるから",
          correct: true,
        },
        {
          text: "放棄による取得も、登記がなければ対抗できないから",
          correct: false,
        },
        {
          text: "放棄後の差押えは、常に登記より優先されるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。登記がなくても対抗できます(判例)。",
    },
  ],
};
