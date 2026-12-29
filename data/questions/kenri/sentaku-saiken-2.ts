import type { Question } from "@/types";

/** q389 選択の方法と効力(民法407条・409条1項・410条・411条)。Issue #848 */
export const sentakuSaiken2: Question = {
  id: "q389",
  topicId: "q344",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてレビュー通ったらマージして次へ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q389 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "選択の方法と効力",
  law: "民法407条・409条1項・410条・411条",
  scenario:
    "Aは、Bに対し、甲と乙のどちらか一方を引き渡す債務を負っている。",
  lesson: [
    "選択の方法。選択権は相手方への意思表示で行使する(407条1項)。第三者が選ぶ場合は、債権者か債務者への意思表示でする(409条1項)。",
    "不能と効力。給付の一部が、選択権を持つ人の過失で不能になったときは、債権は残ったものになる(410条)。選択の効力は債権が発生した時にさかのぼる。ただし、第三者の権利は害せない(411条)。",
  ],
  choices: [
    {
      segments: [
        "第三者Cが選択をすべき場合には、その選択は、AまたはBに対する意思表示によってする。",
      ],
      correct: true,
      reasons: [
        { text: "第三者の選択は、債権者か債務者に伝えればよいから", correct: true },
        { text: "第三者の選択は、AとBの両方に同時に伝える必要があるから", correct: false },
        { text: "第三者は、裁判所に届け出て選択するから", correct: false },
      ],
      explanation:
        "その通り。どちらか一方への意思表示で足ります(民法409条1項)。",
    },
    {
      segments: [
        "選択の効力は、",
        "選択をした時から将来に向かって生じる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "選択の効力は、債権が発生した時にさかのぼるから", correct: true },
        { text: "選択の効力は、引渡しをした時に生じるから", correct: false },
        { text: "選択の効力は、弁済期が来た時に生じるから", correct: false },
      ],
      explanation:
        "誤り。債権の発生の時にさかのぼります(民法411条)。",
    },
    {
      segments: [
        "選択権を有するAの過失によって甲の引渡しが不能になった場合、",
        "Aの債務は、乙も含めて全部消滅する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "債権は、残った乙について存在するから", correct: true },
        { text: "選択権がBに移り、Bは甲を請求するから", correct: false },
        { text: "不能になっても、甲を引き渡す債務が残るから", correct: false },
      ],
      explanation:
        "誤り。残った乙が目的になります(民法410条)。",
    },
    {
      segments: [
        "Aが選択権を有する場合、その選択は、",
        "裁判所に対する申立てによってする。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "選択権は、相手方への意思表示で行使するから", correct: true },
        { text: "選択は、登記所への届出でするから", correct: false },
        { text: "選択は、公正証書を作らなければできないから", correct: false },
      ],
      explanation:
        "誤り。相手方Bへの意思表示でします(民法407条1項)。",
    },
  ],
};
