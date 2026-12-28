import type { Question } from "@/types";

/** q341 委任の報酬・費用と終了(民法648条・650条・653条)。Issue #848 */
export const ininHoushuu: Question = {
  id: "q341",
  topicId: "q64",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「true にして、レビュー通過後にマージして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q341 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "委任の報酬・費用と終了",
  law: "民法648条・650条・653条",
  scenario:
    "Aは、Bに事務の処理を委任した。",
  lesson: [
    "報酬と費用。受任者は、特約がなければ報酬を請求できない。報酬を受ける場合も、原則は事務を履行した後。中途で終了したときなどは、履行の割合に応じて請求できる(648条)。必要な費用は、支出の日以後の利息とともに償還を請求できる。過失なく受けた損害は賠償を請求できる(650条)。",
    "終了。委任者又は受任者の死亡、破産手続開始の決定、受任者の後見開始の審判で終了する(653条)。",
  ],
  choices: [
    {
      segments: [
        "報酬の特約がない場合でも、",
        "Bは、Aに対し、相当の報酬を請求することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "受任者は、特約がなければ、委任者に報酬を請求することができないから", correct: true },
        { text: "受任者は、常に法定の割合の報酬を請求できるから", correct: false },
        { text: "報酬の額は、家庭裁判所が定めることになっているから", correct: false },
      ],
      explanation:
        "誤り。委任は、特約がなければ無報酬です(民法648条1項)。",
    },
    {
      segments: [
        "Bは、委任事務の処理に必要と認められる費用を支出したときは、Aに対し、その費用と支出の日以後の利息の償還を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "必要と認められる費用は、支出の日以後の利息とともに償還を請求できるから", correct: true },
        { text: "費用は受任者の負担で、償還を請求することはできないから", correct: false },
        { text: "償還を請求できるのは費用の元本だけで、利息は請求できないから", correct: false },
      ],
      explanation:
        "その通り。立て替えた費用は、利息も含めて返してもらえます(民法650条1項)。",
    },
    {
      segments: [
        "Aが後見開始の審判を受けた場合、",
        "AB間の委任は、当然に終了する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "後見開始の審判で委任が終了するのは、受任者が審判を受けた場合だから", correct: true },
        { text: "当事者のどちらが審判を受けても、委任は終了するから", correct: false },
        { text: "後見開始の審判は、委任の終了事由に一切含まれないから", correct: false },
      ],
      explanation:
        "誤り。終了事由は「受任者」の後見開始です。委任者Aが審判を受けても終了しません(民法653条3号)。",
    },
    {
      segments: [
        "Aが破産手続開始の決定を受けた場合、AB間の委任は終了する。",
      ],
      correct: true,
      reasons: [
        { text: "委任者又は受任者が破産手続開始の決定を受けたことは、委任の終了事由だから", correct: true },
        { text: "委任が終了するのは、受任者が破産した場合に限られるから", correct: false },
        { text: "破産手続開始の決定は、委任に影響しないから", correct: false },
      ],
      explanation:
        "その通り。破産は、委任者でも受任者でも終了事由です(民法653条2号)。",
    },
  ],
};
