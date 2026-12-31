import type { Question } from "@/types";

/** q673 建築確認(建築基準法6条・7条)。Issue #1302 */
export const kenchikuKakunin4: Question = {
  id: "q673",
  topicId: "q47",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q673 参照",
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
  law: "建築基準法6条・7条",
  scenario:
    "建築確認と完了検査に関して判定せよ。",
  lesson: [
    "確認と審査。一定の建築・大規模の修繕は着工前に確認が必要。計画を変えるときも同じ(6条1項)。審査は大きい建物が35日以内(6条4項)。",
    "完了検査。工事が完了した日から4日以内に申請が届くようにする。やむを得ない理由があれば別(7条2項)。",
  ],
  choices: [
    {
      segments: [
        "建築主は、建築確認を受けた工事が完了したときは、やむを得ない理由がある場合を除き、完了した日から4日以内に建築主事等に到達するように完了検査を申請しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "完了検査の申請期限は4日以内だから", correct: true },
        { text: "14日以内だから", correct: false },
        { text: "期限の定めはないから", correct: false },
      ],
      explanation:
        "完了検査の申請は、完了から4日以内に届くようにします。根拠: 7条2項",
    },
    {
      segments: [
        "建築主事等は、6条1項1号の建築物の確認の申請書を受理した場合、",
        "受理した日から7日以内に、適合するかを審査しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "1号の建築物の審査期限は35日以内だから", correct: true },
        { text: "14日以内だから", correct: false },
        { text: "審査期限はないから", correct: false },
      ],
      explanation:
        "1号・2号の建物は、受理から35日以内に審査します。根拠: 6条4項",
    },
    {
      segments: [
        "6条1項1号の建築物の大規模の修繕をする場合、",
        "建築確認を受ける必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "大規模の修繕にも確認が必要だから", correct: true },
        { text: "完了後に届け出れば足りるから", correct: false },
        { text: "修繕は建築に当たらないから一律不要だから", correct: false },
      ],
      explanation:
        "1号の建物の大規模な修繕には、建築確認が必要です。根拠: 6条1項",
    },
    {
      segments: [
        "建築確認を受けた6条1項1号の建築物の計画を、軽微でない内容に変更して建築する場合、",
        "改めて建築確認を受ける必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "計画の変更にも確認が必要だから", correct: true },
        { text: "着工後の変更は確認不要だから", correct: false },
        { text: "特定行政庁に報告すれば足りるから", correct: false },
      ],
      explanation:
        "軽微でない計画変更は、改めて確認を受けます。根拠: 6条1項",
    },
  ],
};
