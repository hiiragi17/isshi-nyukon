import type { Question } from "@/types";

/** q255 意思表示の到達・公示・受領能力(○3つ) */
export const ishiHyouji3: Question = {
  id: "q255",
  topicId: "q18",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #861)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにする」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q255",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "意思表示(虚偽表示・錯誤・心裡留保)",
  law: "民法97条・98条・98条の2",
  scenario: "意思表示の効力に関する次の記述を判定せよ。",
  lesson: [
    "意思表示は、相手方に到達した時から効力を生じる。発した後に表意者が死亡しても、原則として効力は妨げられない。",
    "相手が正当な理由なく到達を妨げたときは、通常到達すべきだった時に到達したとみなす。",
    "受けた時に意思能力がなかった相手や、未成年者・成年被後見人には、原則として意思表示を対抗できない。",
  ],
  choices: [
    {
      segments: [
        "相手方が正当な理由なく意思表示の通知が到達することを妨げたときは、",
        "その通知は、通常到達すべきであった時に到達したものとみなされる。",
      ],
      correct: true,
      reasons: [
        {
          text: "受け取りを正当な理由なく妨げた場合は、到達したとみなされるから",
          correct: true,
        },
        {
          text: "現実に受け取るまで、到達することはないから",
          correct: false,
        },
        {
          text: "到達を妨げられた通知は、発した時に到達したことになるから",
          correct: false,
        },
      ],
      explanation:
        "その通り。受け取りを拒んでも、逃げられません(97条2項)。",
    },
    {
      segments: [
        "表意者が意思表示の通知を発した後に死亡しても、",
        "意思表示は、原則として、そのためにその効力を妨げられない。",
      ],
      correct: true,
      reasons: [
        {
          text: "通知を発した後の死亡は、効力を妨げないと定められているから",
          correct: true,
        },
        {
          text: "死亡した者の意思表示は、当然に無効になるから",
          correct: false,
        },
        {
          text: "相続人が追認したときに限り、効力を生じるから",
          correct: false,
        },
      ],
      explanation:
        "その通り。原則として、そのまま効力を生じます(97条3項)。",
    },
    {
      segments: [
        "意思表示の相手方が、その意思表示を受けた時に未成年者であった場合でも、",
        "表意者は、誰がこれを知ったかを問わず、その意思表示を当然に未成年者に対抗することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "未成年者には、法定代理人などが知った後でなければ対抗できないから",
          correct: true,
        },
        {
          text: "未成年者に対する意思表示は、常に無効だから",
          correct: false,
        },
        {
          text: "未成年者は、意思表示を受けることが一切できないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。法定代理人や、成年になった本人が知った後でなければ、対抗できません(98条の2)。",
    },
    {
      segments: [
        "表意者が相手方を知ることができないときは、",
        "意思表示は、公示の方法によってすることができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "相手方が分からないときのために、公示の方法が用意されているから",
          correct: true,
        },
        {
          text: "相手方が分からないときは、意思表示をすることができないから",
          correct: false,
        },
        {
          text: "公示の方法は、相手方の所在が分かる場合にだけ使えるから",
          correct: false,
        },
      ],
      explanation:
        "その通り。裁判所の手続で、到達したことにします(98条)。",
    },
  ],
};
