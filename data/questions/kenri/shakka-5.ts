import type { Question } from "@/types";

/** q707 借地借家法(借賃の増減・造作買取請求権)(借地借家法32条・33条・37条)。Issue #1302 */
export const shakka5: Question = {
  id: "q707",
  topicId: "q71",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q707 参照",
  },
  lawVersion: {
    revisionId: "403AC0000000090_20230614_505AC0000000053",
    verifiedAgainst: "2023-06-14",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2023-06-14)が基準日と一致しないため checked とする。",
  },
  category: "権利関係(民法)",
  topic: "借地借家法(借賃の増減・造作買取請求権)",
  law: "借地借家法32条・33条・37条",
  scenario:
    "建物賃貸借の借賃の増減と造作買取りに関して判定せよ。",
  lesson: [
    "借賃が経済事情などで不相当になれば、当事者は将来に向かって増減を請求できる(32条1項)。増額しない特約があれば従う。",
    "増額の協議が調わなければ、借主は相当と認める額を払えば足りる(32条2項)。",
  ],
  choices: [
    {
      segments: [
        "一定の期間、建物の借賃を増額しない旨の特約がある場合には、賃貸人は、その定めに従わなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "不増額特約は有効だから", correct: true },
        { text: "不増額特約は賃貸人に不利なので無効だから", correct: false },
        { text: "経済事情が変わればいつでも増額できるから", correct: false },
      ],
      explanation:
        "増額しない特約は、有効です。根拠: 32条1項ただし書",
    },
    {
      segments: [
        "借賃の増額について協議が調わないときは、請求を受けた賃借人は、",
        "直ちに請求どおりの額を支払わなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "裁判が確定するまでは相当と認める額を支払えば足りるから", correct: true },
        { text: "支払を全部停止できるから", correct: false },
        { text: "前の額を超えては払えないから", correct: false },
      ],
      explanation:
        "裁判が確定するまでは、相当と認める額で足ります。根拠: 32条2項",
    },
    {
      segments: [
        "増額を正当とする裁判が確定し、賃借人が支払った額に不足があるときは、不足額に",
        "利息を付ける必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "年1割の割合の利息を付けて払うから", correct: true },
        { text: "年3分の法定利率を付けるから", correct: false },
        { text: "利息は賃貸人が負担するから", correct: false },
      ],
      explanation:
        "不足額には、年1割の利息を付けます。根拠: 32条2項ただし書",
    },
    {
      segments: [
        "建物の引渡しを受けた賃借人が、その後に建物を取得した者に賃借権を対抗できないとする特約は、",
        "有効である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "31条に反して賃借人に不利な特約は無効だから", correct: true },
        { text: "賃借人の同意があれば有効だから", correct: false },
        { text: "賃貸人と賃借人の間なら有効だから", correct: false },
      ],
      explanation:
        "引渡しによる対抗力を奪う特約は、賃借人に不利なので無効です。根拠: 31条・37条",
    },
  ],
};
