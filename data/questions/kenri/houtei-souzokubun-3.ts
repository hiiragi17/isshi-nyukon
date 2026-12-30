import type { Question } from "@/types";

/** q449 法定相続分(民法902条・903条・939条)。Issue #848 */
export const houteiSouzokubun3: Question = {
  id: "q449",
  topicId: "q23",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「q445〜q449 は、これまでと同じく原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージしてください。子イシューは #1096 の下に作ってください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q449 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "法定相続分",
  law: "民法902条・903条・939条",
  scenario:
    "相続分について、次の記述を判定せよ。",
  lesson: [
    "遺言による指定。被相続人は、遺言で相続分を定め、又は第三者に定めることを委託できる。一部の相続人の分だけ定めたときは、他の相続人の分は法定の規定による(902条)。",
    "放棄と持戻し。相続を放棄した者は、初めから相続人でなかったとみなす(939条)。婚姻20年以上の夫婦で居住用の建物や敷地を遺贈・贈与したときは、持戻し免除の意思を推定する(903条4項)。",
  ],
  choices: [
    {
      segments: [
        "被相続人は、遺言で、共同相続人の相続分を定め、又はこれを定めることを第三者に委託することができる。",
      ],
      correct: true,
      reasons: [
        { text: "遺言で、相続分の指定や委託ができるから", correct: true },
        { text: "相続分は法律で決まり、変えられないから", correct: false },
        { text: "指定には、相続人全員の同意が必要だから", correct: false },
      ],
      explanation:
        "その通り(902条1項)。",
    },
    {
      segments: [
        "被相続人が共同相続人の一部の者の相続分のみを遺言で定めた場合、他の共同相続人の相続分は、法定相続分に関する規定により定められる。",
      ],
      correct: true,
      reasons: [
        { text: "定めのない相続人の分は、法定の規定で決まるから", correct: true },
        { text: "一部だけの指定は、全部が無効になるから", correct: false },
        { text: "残りの相続人は、財産を受けられないから", correct: false },
      ],
      explanation:
        "その通り(902条2項)。",
    },
    {
      segments: [
        "相続の放棄をした者は、その相続に関しては、初めから相続人とならなかったものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "放棄した者は、初めから相続人でないとみなすから", correct: true },
        { text: "放棄しても、相続分は残るから", correct: false },
        { text: "放棄の効果は、放棄の時からだけ生じるから", correct: false },
      ],
      explanation:
        "その通り(939条)。",
    },
    {
      segments: [
        "婚姻期間が20年以上の夫婦の一方が、他方に居住用の建物を遺贈した場合でも、",
        "持戻し免除の意思を表示したものと推定されることはない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "20年以上の夫婦の居住用不動産は、免除を推定するから", correct: true },
        { text: "推定されるのは、贈与の場合だけだから", correct: false },
        { text: "配偶者は、特別受益の対象にならないから", correct: false },
      ],
      explanation:
        "誤り。推定されます(903条4項)。",
    },
  ],
};
