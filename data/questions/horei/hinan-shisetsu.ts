import type { Question } from "@/types";

/** q260 階段の手すり・排煙・非常用照明・直通階段(○3つ) */
export const hinanShisetsu: Question = {
  id: "q260",
  topicId: "q69",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #867)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「True にして」で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q260",
  },
  lawVersion: {
    revisionId: "325CO0000000338_20251201_507CO0000000377",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2025-12-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日と基準日が一致しないので checked。",
  },
  category: "法令上の制限",
  topic: "単体規定",
  law: "建築基準法施行令25条・27条・121条・126条の2・126条の4",
  scenario: "建築基準法施行令の定める避難と安全の基準に関する次の記述を判定せよ。",
  lesson: [
    "高さ1mを超える階段には、原則として手すりを設ける。昇降機の機械室用など、特殊な用途に専用の階段は除かれる。",
    "一定の特殊建築物や大きな建築物には排煙設備が必要。ただし学校や体育館などは除かれる(幼保連携型認定こども園は除かれない)。",
    "非常用の照明装置も、一戸建ての住宅や共同住宅の住戸、学校などには義務がない(幼保連携型認定こども園は、この学校に含まない)。",
    "施行令121条1項により2以上の直通階段を設ける場合、重複する歩行経路の長さにも上限がある。",
  ],
  choices: [
    {
      segments: [
        "高さ1mを超える階段には、",
        "原則として、手すりを設けなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "階段には手すりが必要で、この規定は高さ1m以下の部分には適用されないから",
          correct: true,
        },
        {
          text: "手すりが必要なのは、幅が3mを超える階段だけだから",
          correct: false,
        },
        {
          text: "手すりを設けるかは、建築主の判断に任されているから",
          correct: false,
        },
      ],
      explanation:
        "その通り。高さ1m以下の部分などを除き、手すりが必要です(令25条)。",
    },
    {
      segments: [
        "幼保連携型認定こども園を除く学校には、",
        "施行令126条の2の定める排煙設備を設けなくてもよい。",
      ],
      correct: true,
      reasons: [
        {
          text: "学校等は、排煙設備の規定の適用が除かれているから",
          correct: true,
        },
        {
          text: "学校は、延べ面積がすべて500㎡以下だから",
          correct: false,
        },
        {
          text: "排煙設備は、住宅だけに必要な設備だから",
          correct: false,
        },
      ],
      explanation:
        "その通り。学校や体育館などは除かれています(令126条の2)。",
    },
    {
      segments: [
        "階数が3以上で延べ面積が500㎡を超える共同住宅では、",
        "各住戸の中にも非常用の照明装置を設けなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "共同住宅の住戸は、非常用の照明装置の義務から除かれているから",
          correct: true,
        },
        {
          text: "非常用の照明装置は、病院の病室にだけ必要だから",
          correct: false,
        },
        {
          text: "階数が3以上の建築物には、照明の定めがないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。共同住宅の住戸は除かれます(令126条の4)。",
    },
    {
      segments: [
        "施行令121条1項により2以上の直通階段を設ける場合、その区間を通らずに避難上有効なバルコニーなどに避難できるときを除き、",
        "各階段に至る歩行経路の重複区間の長さは、定められた歩行距離の2分の1を超えてはならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "重複区間の長さは、歩行距離の2分の1が上限だから",
          correct: true,
        },
        {
          text: "経路が重複することは、一切認められないから",
          correct: false,
        },
        {
          text: "重複区間の長さに、上限はないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。どちらの階段にも行けなくなる区間を短くします(令121条3項)。",
    },
  ],
};
