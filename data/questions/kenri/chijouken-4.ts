import type { Question } from "@/types";

/** q543 地上権(地代の準用規定)(民法266条・274条・276条)。Issue #1096 */
export const chijouken4: Question = {
  id: "q543",
  topicId: "q293",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q543 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "地上権(地代の準用規定)",
  law: "民法266条・274条・276条",
  scenario:
    "地上権者が土地の所有者に定期の地代を支払う場合について、次の記述を判定せよ。",
  lesson: [
    "永小作権の準用。定期の地代を払う地上権には、274条〜276条が準用される(266条1項)。不可抗力で収益の損失があっても、地代の免除や減額は請求できない(274条)。",
    "放棄と消滅請求。不可抗力で引き続き3年以上全く収益がないなどのときは放棄できる(275条)。引き続き2年以上地代を怠ったときは、土地の所有者は消滅を請求できる(276条)。",
  ],
  choices: [
    {
      segments: [
        "地上権者が引き続き2年以上地代の支払を怠ったときは、土地の所有者は、地上権の消滅を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "2年以上の滞納は、消滅請求の事由だから", correct: true },
        { text: "1回でも滞納すれば消滅するから", correct: false },
        { text: "地代の滞納では消滅請求できないから", correct: false },
      ],
      explanation:
        "その通り(266条1項・276条)。",
    },
    {
      segments: [
        "地上権者は、不可抗力により収益について損失を受けたときであっても、地代の免除又は減額を請求することができない。",
      ],
      correct: true,
      reasons: [
        { text: "不可抗力でも、減免請求はできないから", correct: true },
        { text: "不可抗力なら、当然に免除されるから", correct: false },
        { text: "所有者の承諾があれば当然に減額されるから", correct: false },
      ],
      explanation:
        "その通り(266条1項・274条)。",
    },
    {
      segments: [
        "地上権者は、不可抗力によって、引き続き3年以上全く収益を得なかったときは、その権利を放棄することができる。",
      ],
      correct: true,
      reasons: [
        { text: "3年以上収益がなければ、放棄できるから", correct: true },
        { text: "放棄には所有者の同意が要るから", correct: false },
        { text: "地上権は、放棄できないから", correct: false },
      ],
      explanation:
        "その通り(266条1項・275条)。",
    },
    {
      segments: [
        "地上権者が地代の支払を怠った場合、",
        "その期間が引き続き2年に満たなくても、土地の所有者は、276条により地上権の消滅を請求することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "引き続き2年以上の滞納が要件だから", correct: true },
        { text: "滞納があれば、いつでも請求できるから", correct: false },
        { text: "地代の滞納では一切請求できないから", correct: false },
      ],
      explanation:
        "誤り。276条の消滅請求は、引き続き2年以上の滞納が要件です。",
    },
  ],
};
