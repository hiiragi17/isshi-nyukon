import type { Question } from "@/types";

/** q668 法定利率と金銭債務(民法404条・412条・419条)。Issue #1302 */
export const kinsenSaimu5: Question = {
  id: "q668",
  topicId: "q279",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q668 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "法定利率と金銭債務",
  law: "民法404条・412条・419条",
  scenario:
    "Bは、Aに金銭を支払う債務を負っている。法定利率と金銭債務の不履行に関して判定せよ。",
  lesson: [
    "法定利率。利息の利率は、別段の意思表示がなければ利息が生じた最初の時点の法定利率で、当初年3%。3年ごとに変動する(404条)。",
    "金銭債務。遅滞の最初の時点の法定利率で賠償額を定め、約定利率が高ければそれによる。損害の証明は不要で、不可抗力も抗弁にならない(419条)。",
  ],
  choices: [
    {
      segments: [
        "期限の定めのない債務について、Bは、Aから履行の請求を受けた時から遅滞の責任を負う。",
      ],
      correct: true,
      reasons: [
        { text: "期限の定めがなければ請求の時から遅滞だから", correct: true },
        { text: "債務の成立の時から遅滞だから", correct: false },
        { text: "弁済期が定まらない限り遅滞しないから", correct: false },
      ],
      explanation:
        "期限がなければ、請求を受けた時から遅滞です。根拠: 412条3項",
    },
    {
      segments: [
        "Aは、金銭債務の不履行による損害賠償を請求する場合、実際の損害額を証明する必要がない。",
      ],
      correct: true,
      reasons: [
        { text: "金銭債務では損害の証明を要しないから", correct: true },
        { text: "損害の証明が請求の要件だから", correct: false },
        { text: "裁判所が職権で損害を調べるから", correct: false },
      ],
      explanation:
        "金銭債務では、損害の証明は不要です。根拠: 419条2項",
    },
    {
      segments: [
        "約定利率が法定利率を超えるときは、金銭債務の不履行による損害賠償の額は、約定利率によって定める。",
      ],
      correct: true,
      reasons: [
        { text: "約定利率が高ければ約定による", correct: true },
        { text: "常に法定利率で計算するから", correct: false },
        { text: "約定利率は利息にだけ使うから", correct: false },
      ],
      explanation:
        "約束した利率が法定より高ければ、その利率で計算します。根拠: 419条1項ただし書",
    },
    {
      segments: [
        "利息を生ずべき債権で利率の定めがない場合の利率は、",
        "利息を支払う時点の法定利率である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "利息が生じた最初の時点の法定利率だから", correct: true },
        { text: "常に年5%だから", correct: false },
        { text: "当事者が後で決めるまで無利息だから", correct: false },
      ],
      explanation:
        "利率は、利息が生じた最初の時点の法定利率です。根拠: 404条1項",
    },
  ],
};
