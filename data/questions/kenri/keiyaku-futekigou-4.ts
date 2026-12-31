import type { Question } from "@/types";

/** q537 契約不適合(競売と担保権)(民法568条・570条)。Issue #1096 */
export const keiyakuFutekigou4: Question = {
  id: "q537",
  topicId: "q40",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q537 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "契約不適合(競売と担保権)",
  law: "民法568条・570条",
  scenario:
    "競売や抵当権のある不動産の売買について、次の記述を判定せよ。",
  lesson: [
    "競売。買受人は、解除や代金減額を請求できる。ただし、種類・品質の不適合には適用されない(568条1項・4項)。債務者が不存在を知りながら申し出なかったときは、損害賠償も請求できる(3項)。",
    "担保権。契約の内容に適合しない抵当権などがあり、買主が費用を支出して所有権を保存したときは、費用の償還を請求できる(570条)。",
  ],
  choices: [
    {
      segments: [
        "競売の目的物の種類又は品質に関する不適合については、競売における担保の責任の規定は適用されない。",
      ],
      correct: true,
      reasons: [
        { text: "競売は、種類・品質の責任がないから", correct: true },
        { text: "競売でも、通常の売買と同じ責任があるから", correct: false },
        { text: "債務者が常に全責任を負うから", correct: false },
      ],
      explanation:
        "その通り(568条4項)。",
    },
    {
      segments: [
        "競売における買受人は、権利の一部がないときなど所定の場合には、債務者に対し、契約の解除をし、又は代金の減額を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "競売でも、解除や減額の請求ができるから", correct: true },
        { text: "競売では、一切の請求ができないから", correct: false },
        { text: "請求の相手は、常に裁判所だから", correct: false },
      ],
      explanation:
        "その通り(568条1項)。",
    },
    {
      segments: [
        "買い受けた不動産に契約の内容に適合しない抵当権があり、買主が費用を支出してその不動産の所有権を保存したときは、買主は、売主に対し、その費用の償還を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "所有権の保存の費用は、償還されるから", correct: true },
        { text: "費用は、常に買主の負担だから", correct: false },
        { text: "抵当権者に請求するから", correct: false },
      ],
      explanation:
        "その通り(570条)。",
    },
    {
      segments: [
        "競売において、債務者が権利の不存在を知りながら申し出なかったときでも、",
        "買受人は、債務者に対して損害賠償を請求することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "知りながら申し出なかった債務者には、請求できるから", correct: true },
        { text: "競売では、損害賠償がないから", correct: false },
        { text: "損害賠償は、裁判所が払うから", correct: false },
      ],
      explanation:
        "誤り。買受人は損害賠償を請求できます(568条3項)。",
    },
  ],
};
