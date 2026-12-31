import type { Question } from "@/types";

/** q581 売買の解除と代金の支払(果実・利息・抵当権の登記)(民法540条・575条・577条)。Issue #1196 */
export const bukkenHendo5: Question = {
  id: "q581",
  topicId: "q21",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q581 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "売買の解除と代金の支払(果実・利息・抵当権の登記)",
  law: "民法540条・575条・577条",
  scenario:
    "売主Aと買主Bの甲土地の売買に関して、次の記述を判定せよ。",
  lesson: [
    "解除の撤回。解除の意思表示は撤回できない(540条2項)。引き渡していない目的物に生じた果実は売主のもの(575条1項)。",
    "代金。買主は引渡しの日から代金の利息を払う。支払期限があるときは期限まで不要(575条2項)。契約に合わない抵当権の登記があるときは、消滅請求の手続が終わるまで代金の支払を拒める(577条1項)。",
  ],
  choices: [
    {
      segments: [
        "甲土地が引き渡される前に甲土地から果実が生じたときは、その果実は、Aに帰属する。",
      ],
      correct: true,
      reasons: [
        { text: "引渡し前の果実は売主のものだから", correct: true },
        { text: "買主のものになるから", correct: false },
        { text: "二人で分けるから", correct: false },
      ],
      explanation:
        "その通り(575条1項)。",
    },
    {
      segments: [
        "代金の支払について期限がある場合でも、Bは、",
        "引渡しの日から直ちに代金の利息を支払わなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "期限が来るまで利息は不要だから", correct: true },
        { text: "契約の日から払うから", correct: false },
        { text: "利息は一切いらないから", correct: false },
      ],
      explanation:
        "誤り。期限が到来するまで利息を払う必要はありません(575条2項ただし書)。",
    },
    {
      segments: [
        "甲土地に契約の内容に適合しない抵当権の登記がある場合でも、Bは、",
        "抵当権消滅請求の手続をする間、代金の支払を拒むことはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "手続が終わるまで、支払を拒めるから", correct: true },
        { text: "抵当権が消えるまで払えないから", correct: false },
        { text: "代金を半分払うから", correct: false },
      ],
      explanation:
        "誤り。消滅請求の手続が終わるまで代金の支払を拒めます(577条1項)。",
    },
    {
      segments: [
        "Aが解除権の行使としてBに解除の意思表示をした後でも、",
        "Aは、Bの承諾がなくても、その意思表示を撤回して契約を存続させることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "解除の意思表示は撤回できないから", correct: true },
        { text: "相手の承諾があれば自由だから", correct: false },
        { text: "1か月以内なら撤回できるから", correct: false },
      ],
      explanation:
        "誤り。解除の意思表示は撤回できません(540条2項)。",
    },
  ],
};
