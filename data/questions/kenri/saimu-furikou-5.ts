import type { Question } from "@/types";

/** q587 損害賠償の方法と将来の利益の控除(民法415条・417条・417条の2・421条)。Issue #1196 */
export const saimuFurikou5: Question = {
  id: "q587",
  topicId: "q41",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q587 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "損害賠償の方法と将来の利益の控除",
  law: "民法415条・417条・417条の2・421条",
  scenario:
    "債務不履行による損害賠償に関して、次の記述を判定せよ。",
  lesson: [
    "賠償の方法。別段の意思表示がなければ、金銭で額を定める(417条)。金銭以外を充てると予定した場合も、賠償額の予定の規定が準用される(421条)。",
    "将来の利益。将来の利益の賠償額を定めるとき、利息相当額は、賠償請求権が生じた時点の法定利率で控除する(417条の2第1項)。債務の不履行が債務者の責めによらないときは、賠償できない(415条1項ただし書)。",
  ],
  choices: [
    {
      segments: [
        "損害賠償は、別段の意思表示がないときは、金銭をもってその額を定める。",
      ],
      correct: true,
      reasons: [
        { text: "金銭賠償が原則だから", correct: true },
        { text: "原状回復が原則だから", correct: false },
        { text: "債権者が自由に選ぶから", correct: false },
      ],
      explanation:
        "その通り(417条)。",
    },
    {
      segments: [
        "将来取得すべき利益の賠償額を定める際に利息相当額を控除する場合は、",
        "賠償金が実際に支払われる時点の法定利率によらなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "請求権が生じた時点の法定利率によるから", correct: true },
        { text: "支払時の利率だから", correct: false },
        { text: "当事者がいつでも自由に決めるから", correct: false },
      ],
      explanation:
        "誤り。損害賠償の請求権が生じた時点の法定利率によります(417条の2第1項)。",
    },
    {
      segments: [
        "債務の不履行が、契約と取引上の社会通念に照らして債務者の責めに帰することができない事由によるときでも、",
        "債権者は、債務者に損害賠償を請求することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "帰責事由がなければ賠償できないから", correct: true },
        { text: "無過失責任が原則だから", correct: false },
        { text: "不履行があれば常に請求できるから", correct: false },
      ],
      explanation:
        "誤り。債務者に帰責事由がないときは請求できません(415条1項ただし書)。",
    },
    {
      segments: [
        "当事者が金銭でないものを損害の賠償に充てると予定した場合には、",
        "賠償額の予定の規定は準用されず、予定は無効になる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "賠償額の予定の規定が準用されるから", correct: true },
        { text: "金銭以外は一切使えないから", correct: false },
        { text: "裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "誤り。賠償額の予定の規定が準用されます(421条)。",
    },
  ],
};
