import type { Question } from "@/types";

/** q471 債権者代位権(要件と効果)(民法423条・423条の3・423条の5)。Issue #1096 */
export const saikenshaDaii3: Question = {
  id: "q471",
  topicId: "q270",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の5問 q470〜q474 も進めますか？」への返事。本人の言葉「いっし進めて」、依頼文「q470〜q474 を追加し、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。子イシューは #1096 の下に作ってください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q471 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "債権者代位権(要件と効果)",
  law: "民法423条・423条の3・423条の5",
  scenario:
    "AがBに対して債権を有し、BがCに対して権利を有する場合の債権者代位権について、次の記述を判定せよ。",
  lesson: [
    "行使できない場合。Aの債権が強制執行で実現できないものであるときは、代位して行使できない(423条3項)。",
    "支払先とBの立場。目的が金銭の支払や動産の引渡しなら、Aは自分への支払・引渡しを求められ、CがAに支払えば、その権利は消滅する(423条の3)。Aが代位しても、Bは自分で取立てなどができ、CもBに履行できる(423条の5)。",
  ],
  choices: [
    {
      segments: [
        "Aの債権が強制執行により実現することのできないものであるときは、Aは、BのCに対する権利を代位して行使することができない。",
      ],
      correct: true,
      reasons: [
        { text: "強制執行で実現できない債権では、代位できないから", correct: true },
        { text: "債権があれば、性質を問わず代位できるから", correct: false },
        { text: "代位には、必ずBの同意が必要だから", correct: false },
      ],
      explanation:
        "その通り(423条3項)。",
    },
    {
      segments: [
        "Aが代位権を行使し、BのCに対する権利が金銭の支払を目的とする場合において、CがAの請求に応じてAに支払をしたときは、BのCに対する権利は、これによって消滅する。",
      ],
      correct: true,
      reasons: [
        { text: "相手方が代位債権者に支払えば、被代位権利は消滅するから", correct: true },
        { text: "Aに支払っても、CはBに改めて支払う義務があるから", correct: false },
        { text: "権利が消滅するのは、Bが追認した場合だけだから", correct: false },
      ],
      explanation:
        "その通り(423条の3後段)。",
    },
    {
      segments: [
        "Aが代位権を行使した場合であっても、Cは、その権利について、Bに対して履行をすることを妨げられない。",
      ],
      correct: true,
      reasons: [
        { text: "代位があっても、相手方は債務者に履行できるから", correct: true },
        { text: "代位されると、Cは代位債権者にしか支払えないから", correct: false },
        { text: "代位されると、Cは支払を一切してはならないから", correct: false },
      ],
      explanation:
        "その通り(423条の5後段)。",
    },
    {
      segments: [
        "Aが代位して行使する権利が動産の引渡しを目的とするものである場合、Aは、Cに対し、",
        "その動産を自分に引き渡すよう求めることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "動産の引渡しは、代位債権者自身への引渡しを求められるから", correct: true },
        { text: "動産の引渡しは、代位の対象にならないから", correct: false },
        { text: "引渡しを受けられるのは、裁判所だけだから", correct: false },
      ],
      explanation:
        "誤り。求められます(423条の3前段)。",
    },
  ],
};
