import type { Question } from "@/types";

/** q665 買戻し(民法579条・580条・581条)。Issue #1302 */
export const kaimodoshi5: Question = {
  id: "q665",
  topicId: "q274",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q665 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "買戻し",
  law: "民法579条・580条・581条",
  scenario:
    "Aは、Bに土地を売り、同時に買戻しの特約をした。買戻しに関して判定せよ。",
  lesson: [
    "特約の時期と内容。不動産の売主は、売買契約と同時の特約で、代金と契約費用を返して解除できる(579条)。",
    "期間。10年を超えられず、定めれば伸長できない。定めがなければ5年以内。登記すれば第三者に対抗できる(580条・581条)。",
  ],
  choices: [
    {
      segments: [
        "買戻しの期間を定めなかったときは、Aは、5年以内に買戻しをしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "期間の定めがなければ5年以内だから", correct: true },
        { text: "10年以内だから", correct: false },
        { text: "期間の定めがなければいつでもできるから", correct: false },
      ],
      explanation:
        "期間を定めないと、5年以内の買戻しになります。根拠: 580条3項",
    },
    {
      segments: [
        "Aが買戻しの期間を7年と定めた場合、後でBと合意しても、その期間を伸長することはできない。",
      ],
      correct: true,
      reasons: [
        { text: "定めた期間は伸長できないから", correct: true },
        { text: "合意があれば10年まで伸ばせるから", correct: false },
        { text: "登記すれば伸ばせるから", correct: false },
      ],
      explanation:
        "定めた買戻し期間は、後から伸ばせません。根拠: 580条2項",
    },
    {
      segments: [
        "Aが売買契約と同時に買戻しの特約を登記したときは、Aは、買戻しを第三者に対抗することができる。",
      ],
      correct: true,
      reasons: [
        { text: "契約と同時の登記が対抗要件だから", correct: true },
        { text: "特約は当事者間だけのものだから", correct: false },
        { text: "登記は不要で常に対抗できるから", correct: false },
      ],
      explanation:
        "同時に登記すれば、第三者にも主張できます。根拠: 581条1項",
    },
    {
      segments: [
        "Aが買戻しの特約に基づいて返還する金額について、",
        "当事者の別段の合意がなければ、Bが支払った代金だけを返せばよく、契約の費用は返さなくてよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "代金と契約の費用を返して解除するから", correct: true },
        { text: "費用は常に買主負担で返さないから", correct: false },
        { text: "返すのは固定資産税の額だけだから", correct: false },
      ],
      explanation:
        "代金に加えて、契約の費用も返します。根拠: 579条",
    },
  ],
};
