import type { Question } from "@/types";

/** q574 共有物の分割と所在等不明共有者の持分(民法258条・262条の2・262条の3)。Issue #1196 */
export const kyouyuu5: Question = {
  id: "q574",
  topicId: "q45",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q574 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "共有物の分割と所在等不明共有者の持分",
  law: "民法258条・262条の2・262条の3",
  scenario:
    "A、B及びCが共有する甲土地に関して、次の記述を判定せよ。",
  lesson: [
    "分割。協議が調わないときや協議ができないときは、裁判所に分割を請求できる(258条1項)。現物分割や賠償分割ができないときや、価格が著しく下がるおそれがあるときは、競売を命じられる(258条3項)。",
    "所在等不明。共有者は、裁判所の裁判で所在等不明の共有者の持分を取得したり、譲渡する権限を得たりできる(262条の2・262条の3)。",
  ],
  choices: [
    {
      segments: [
        "分割について共有者間に協議が調わないときは、Aは、甲土地の分割を裁判所に請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "協議が調わないときは、裁判で分割できるから", correct: true },
        { text: "全員の同意がないと分割できないから", correct: false },
        { text: "裁判所は分割に関与できないから", correct: false },
      ],
      explanation:
        "その通り(258条1項)。",
    },
    {
      segments: [
        "裁判所は、甲土地の現物を分割する方法などで分割できないときは、その競売を命ずることができる。",
      ],
      correct: true,
      reasons: [
        { text: "分割できないときは、競売を命じられるから", correct: true },
        { text: "競売は認められないから", correct: false },
        { text: "共有のままにするしかないから", correct: false },
      ],
      explanation:
        "その通り(258条3項)。",
    },
    {
      segments: [
        "AがCの所在を知ることができないときは、裁判所は、Aの請求により、Cの持分をAに取得させる旨の裁判をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "所在等不明共有者の持分を取得できる制度があるから", correct: true },
        { text: "所在不明でも手放させられないから", correct: false },
        { text: "Cの持分は当然に消滅するから", correct: false },
      ],
      explanation:
        "その通り(262条の2第1項)。",
    },
    {
      segments: [
        "Aが裁判によってCの持分を取得した場合、Cは、",
        "Aに対し、何の支払も請求することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "持分の時価相当額を請求できるから", correct: true },
        { text: "取得は無償だから", correct: false },
        { text: "請求できるのは代金の半分だから", correct: false },
      ],
      explanation:
        "誤り。Cは持分の時価相当額の支払を請求できます(262条の2第4項)。",
    },
  ],
};
