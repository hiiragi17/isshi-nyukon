import type { Question } from "@/types";

/** q365 管理人の権限と命令の効力(民法264条の2・264条の3・264条の9)。Issue #848 */
export const shoyuushaFumeiTochi2: Question = {
  id: "q365",
  topicId: "q131",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「Trueにしてレビュー問題なければマージして次」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q365 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "管理人の権限と命令の効力",
  law: "民法264条の2・264条の3・264条の9",
  scenario:
    "所有者不明土地管理命令と管理不全土地管理命令を考える。",
  lesson: [
    "所有者不明土地管理命令。命令の効力は、対象の土地にある、その土地の所有者が持つ動産にも及ぶ(264条の2第2項)。管理と処分の権利は、管理人に専属する。保存行為や性質を変えない利用・改良を超える行為には、裁判所の許可が要る(264条の3)。",
    "管理不全土地管理命令。裁判所は、この命令をするときは、管理不全土地管理人を選任しなければならない(264条の9第3項)。",
  ],
  choices: [
    {
      segments: [
        "所有者不明土地管理命令が発せられた場合、",
        "対象の土地の管理及び処分をする権利は、所有者と所有者不明土地管理人が共同して有する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "管理と処分の権利は、所有者不明土地管理人に専属するから", correct: true },
        { text: "命令が出ても、管理と処分の権利は所有者だけに残るから", correct: false },
        { text: "管理人にあるのは管理の権利だけで、処分は裁判所が行うから", correct: false },
      ],
      explanation:
        "誤り。権利は管理人だけが持ちます(民法264条の3第1項)。",
    },
    {
      segments: [
        "所有者不明土地管理命令の効力は、その対象とされた土地にある動産のうち、土地の所有者が所有するものにも及ぶ。",
      ],
      correct: true,
      reasons: [
        { text: "土地の所有者が持つ、土地上の動産にも効力が及ぶと定められているから", correct: true },
        { text: "命令の効力は土地だけで、動産には一切及ばないから", correct: false },
        { text: "土地にある動産は、誰のものでもすべて効力が及ぶから", correct: false },
      ],
      explanation:
        "その通り。所有者の動産にも及びます(民法264条の2第2項)。",
    },
    {
      segments: [
        "所有者不明土地管理人が",
        "保存行為をするには、裁判所の許可を得なければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "許可が要るのは、保存行為などの範囲を超える行為だから", correct: true },
        { text: "管理人は、どんな行為にも裁判所の許可が要るから", correct: false },
        { text: "管理人は、保存行為をする権限を持たないから", correct: false },
      ],
      explanation:
        "誤り。保存行為に許可はいりません(民法264条の3第2項)。",
    },
    {
      segments: [
        "裁判所は、管理不全土地管理命令をする場合において、",
        "必要がないと認めるときは、管理不全土地管理人を選任しないことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "命令をするときは、管理人を必ず選任しなければならないから", correct: true },
        { text: "管理人は、利害関係人が自分で選ぶことになっているから", correct: false },
        { text: "管理不全土地管理命令には、管理人の制度がないから", correct: false },
      ],
      explanation:
        "誤り。命令と一緒に管理人を必ず選びます(民法264条の9第3項)。",
    },
  ],
};
