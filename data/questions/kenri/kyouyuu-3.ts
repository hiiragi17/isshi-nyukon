import type { Question } from "@/types";

/** q451 共有(民法250条・252条・253条・255条)。Issue #1096 */
export const kyouyuu3: Question = {
  id: "q451",
  topicId: "q45",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「一肢入魂の次の5問 q450〜q454 を進めてください。原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージしてください。子イシューは #1096 の下に作ってください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q451 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "共有",
  law: "民法250条・252条・253条・255条",
  scenario:
    "A、B及びCが建物を共有している場合について、次の記述を判定せよ。",
  lesson: [
    "持分。持分は相等しいものと推定する(250条)。共有者の一人が持分を放棄したとき、又は死亡して相続人がないときは、その持分は他の共有者に帰属する(255条)。",
    "負担と賃貸。管理の費用を払う義務を1年以内に果たさないと、他の共有者は相当の償金を払ってその持分を取得できる(253条2項)。持分の価格の過半数で設定できる建物の賃借権は、3年を超えないもの(252条4項)。",
  ],
  choices: [
    {
      segments: [
        "A、B及びCの持分の割合が明らかでないときは、各共有者の持分は、相等しいものと推定される。",
      ],
      correct: true,
      reasons: [
        { text: "持分は、相等しいものと推定されるから", correct: true },
        { text: "割合が明らかでなければ、共有は成立しないから", correct: false },
        { text: "割合は、建物を使用する者が決めるから", correct: false },
      ],
      explanation:
        "その通り(250条)。",
    },
    {
      segments: [
        "Aがその持分を放棄したときは、その持分は、B及びCに帰属する。",
      ],
      correct: true,
      reasons: [
        { text: "放棄された持分は、他の共有者に帰属するから", correct: true },
        { text: "放棄された持分は、国のものになるから", correct: false },
        { text: "持分は、共有者の一人だけでは放棄できないから", correct: false },
      ],
      explanation:
        "その通り(255条)。",
    },
    {
      segments: [
        "Aが1年以内に持分に応じた管理の費用を支払う義務を履行しないときは、B及びCは、相当の償金を支払ってAの持分を取得することができる。",
      ],
      correct: true,
      reasons: [
        { text: "1年以内に義務を果たさないと、償金を払って持分を取得できるから", correct: true },
        { text: "費用を払わないだけでは、持分を取得する手段がないから", correct: false },
        { text: "持分の取得には、裁判所の競売が必要だから", correct: false },
      ],
      explanation:
        "その通り(253条2項)。",
    },
    {
      segments: [
        "共有者は、持分の価格の過半数による決定で、共有している建物に、",
        "期間が5年の賃借権を設定することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "過半数で設定できる建物の賃借権は、3年以内だから", correct: true },
        { text: "建物の賃貸は、持分の過半数では一切決められないから", correct: false },
        { text: "賃借権の設定は、各共有者が単独でできるから", correct: false },
      ],
      explanation:
        "誤り。過半数で決められるのは3年までです(252条4項3号)。",
    },
  ],
};
