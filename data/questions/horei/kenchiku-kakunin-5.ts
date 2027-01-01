import type { Question } from "@/types";

/** q719 建築確認(建築基準法6条・6条の2・7条)。Issue #1302 */
export const kenchikuKakunin5: Question = {
  id: "q719",
  topicId: "q47",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q719 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000201_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "法令上の制限",
  topic: "建築確認",
  law: "建築基準法6条・6条の2・7条",
  scenario:
    "建築確認と完了検査に関して判定せよ。",
  lesson: [
    "防火・準防火地域外で、増築・改築・移転の部分が10㎡以内なら、確認は不要(6条2項)。",
    "完了検査の申請は、工事完了の日から4日以内に建築主事等に到達するように(7条2項)。",
  ],
  choices: [
    {
      segments: [
        "防火地域及び準防火地域外において建築物を改築しようとする場合で、改築に係る部分の床面積の合計が10平方メートル以内であるときは、建築確認を受ける必要はない。",
      ],
      correct: true,
      reasons: [
        { text: "防火・準防火地域外の10㎡以内は不要だから", correct: true },
        { text: "改築はすべて確認が必要だから", correct: false },
        { text: "防火地域内でも10㎡以内なら不要だから", correct: false },
      ],
      explanation:
        "防火・準防火地域外の10㎡以内の改築は、確認が不要です。根拠: 6条2項",
    },
    {
      segments: [
        "建築主事等は、完了検査の申請を受理した日から7日以内に、建築物及びその敷地が建築基準関係規定に適合しているかを検査しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "検査は受理から7日以内だから", correct: true },
        { text: "受理から4日以内に検査するから", correct: false },
        { text: "検査の期限はないから", correct: false },
      ],
      explanation:
        "建築主事等などは、受理した日から7日以内に検査します。根拠: 7条4項",
    },
    {
      segments: [
        "指定確認検査機関の確認を受け、確認済証の交付を受けたときは、その確認は建築主事等の確認とみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "指定機関の確認は主事の確認とみなすから", correct: true },
        { text: "主事の確認を改めて受けるから", correct: false },
        { text: "指定機関の確認は参考意見だから", correct: false },
      ],
      explanation:
        "指定確認検査機関の確認は、建築主事等の確認とみなされます。根拠: 6条の2第1項",
    },
    {
      segments: [
        "建築主は、建築確認を受けた工事が完了したときは、やむを得ない理由がある場合を除き、完了した日から",
        "14日以内に建築主事等に到達するように完了検査を申請しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "申請は完了から4日以内だから", correct: true },
        { text: "申請は完了から7日以内だから", correct: false },
        { text: "申請に期限はないから", correct: false },
      ],
      explanation:
        "完了の日から4日以内に到達するように申請します。根拠: 7条2項",
    },
  ],
};
