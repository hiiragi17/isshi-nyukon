import type { Question } from "@/types";

/** q452 不法行為(使用者・注文者の責任と過失相殺)(民法715条・716条・722条)。Issue #1096 */
export const fuhouKoui3: Question = {
  id: "q452",
  topicId: "q59",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「一肢入魂の次の5問 q450〜q454 を進めてください。原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージしてください。子イシューは #1096 の下に作ってください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q452 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "不法行為(使用者・注文者の責任と過失相殺)",
  law: "民法715条・716条・722条",
  scenario:
    "不法行為による損害賠償について、次の記述を判定せよ。",
  lesson: [
    "使用者と監督者。使用者は、被用者が事業の執行について第三者に加えた損害を賠償する。選任と監督に相当の注意をしたとき、又は相当の注意をしても損害が生ずべきときは別。代わって監督する者も同じ責任を負う(715条1項・2項)。",
    "注文者と過失相殺。注文者は、注文又は指図に過失がなければ、請負人が仕事で第三者に加えた損害の責任を負わない(716条)。被害者に過失があったときは、裁判所は、考慮して賠償額を定めることができる(722条2項)。",
  ],
  choices: [
    {
      segments: [
        "使用者が被用者の選任及びその事業の監督について相当の注意をしたときは、使用者は、被用者が事業の執行について第三者に加えた損害を賠償する責任を負わない。",
      ],
      correct: true,
      reasons: [
        { text: "選任と監督に相当の注意をした使用者は、責任を負わないから", correct: true },
        { text: "使用者は、どんな場合も責任を免れないから", correct: false },
        { text: "責任を免れるのは、被用者に資力があるときだけだから", correct: false },
      ],
      explanation:
        "その通り(715条1項ただし書)。",
    },
    {
      segments: [
        "注文者は、注文又は指図について過失がない場合でも、",
        "請負人がその仕事について第三者に加えた損害を賠償する責任を負う。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "注文や指図に過失がなければ、注文者は責任を負わないから", correct: true },
        { text: "注文者は、いつでも請負人の使用者になるから", correct: false },
        { text: "注文者は、過失があっても責任を負わないから", correct: false },
      ],
      explanation:
        "誤り。負いません(716条)。",
    },
    {
      segments: [
        "不法行為の被害者に過失があったときは、裁判所は、",
        "必ず損害賠償の額を減らさなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "減らすかどうかは、裁判所が考慮して定められるから", correct: true },
        { text: "被害者の過失は、賠償額に一切影響しないから", correct: false },
        { text: "被害者に過失があると、請求できなくなるから", correct: false },
      ],
      explanation:
        "誤り。考慮して定めることができる、です(722条2項)。",
    },
    {
      segments: [
        "使用者に代わって事業を監督する者は、被用者がその事業の執行について第三者に損害を加えた場合でも、",
        "使用者としての責任を負うことはない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "代わって監督する者も、同じ責任を負うから", correct: true },
        { text: "監督する者は、被用者より重い責任だけを負うから", correct: false },
        { text: "監督する者の責任は、故意がある場合に限られるから", correct: false },
      ],
      explanation:
        "誤り。負います(715条2項)。",
    },
  ],
};
