import type { Question } from "@/types";

/** q704 借地借家法(存続期間・更新・定期借家)(借地借家法29条・38条)。Issue #1302 */
export const shakuchiShakka5: Question = {
  id: "q704",
  topicId: "q20",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q704 参照",
  },
  lawVersion: {
    revisionId: "403AC0000000090_20230614_505AC0000000053",
    verifiedAgainst: "2023-06-14",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2023-06-14)が基準日と一致しないため checked とする。",
  },
  category: "権利関係(民法)",
  topic: "借地借家法(存続期間・更新・定期借家)",
  law: "借地借家法29条・38条",
  scenario:
    "定期建物賃貸借と建物賃貸借の期間に関して判定せよ。",
  lesson: [
    "期間1年以上の定期借家は、期間満了の1年前から6月前までに終了の通知が必要(38条6項)。",
    "床面積200㎡未満の居住用で、転勤などやむを得ない事情があれば、賃借人は中途解約でき、申入れから1か月で終了(38条7項)。",
  ],
  choices: [
    {
      segments: [
        "定期建物賃貸借で期間が1年以上の場合、賃貸人は、期間満了の1年前から6月前までの間に終了の通知をしなければ、原則として、その終了を賃借人に対抗することができない。",
      ],
      correct: true,
      reasons: [
        { text: "原則として通知期間内の通知がないと対抗できないから", correct: true },
        { text: "通知なしでも当然に対抗できるから", correct: false },
        { text: "通知は1か月前でよいから", correct: false },
      ],
      explanation:
        "1年以上の定期借家は、終了の通知が必要です。期間後に通知したときは、6か月たてば対抗できます。根拠: 38条6項",
    },
    {
      segments: [
        "床面積が200㎡未満の居住用建物の定期賃貸借で、転勤のためその建物を生活の本拠にできなくなった賃借人は、解約を申し入れることができる。",
      ],
      correct: true,
      reasons: [
        { text: "やむを得ない事情がある小規模な居住用には中途解約が認められるから", correct: true },
        { text: "定期借家は中途解約が一切できないから", correct: false },
        { text: "床面積に関係なくできるから", correct: false },
      ],
      explanation:
        "200㎡未満の居住用で事情があれば、中途解約できます。根拠: 38条7項",
    },
    {
      segments: [
        "建物の賃貸借には、存続期間を50年を超えられないとする民法604条の規定は適用されない。",
      ],
      correct: true,
      reasons: [
        { text: "29条2項で民法604条を排除しているから", correct: true },
        { text: "建物も50年が上限だから", correct: false },
        { text: "建物の上限は30年だから", correct: false },
      ],
      explanation:
        "建物の賃貸借には、民法604条の上限はありません。根拠: 29条2項",
    },
    {
      segments: [
        "床面積200㎡未満の居住用建物の定期賃貸借で、転勤のため生活の本拠にできなくなった賃借人が解約を申し入れたときは、賃貸借は、",
        "解約の申入れの日から3か月を経過することによって終了する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "38条7項の解約は1か月で終了するから", correct: true },
        { text: "6か月で終了するから", correct: false },
        { text: "直ちに終了するから", correct: false },
      ],
      explanation:
        "この事情による解約は、申入れから1か月で終わります。根拠: 38条7項",
    },
  ],
};
