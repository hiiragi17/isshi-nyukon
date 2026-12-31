import type { Question } from "@/types";

/** q618 意思表示の到達と受領能力・公示(民法97条・98条・98条の2)。Issue #1196 */
export const ishiHyouji5: Question = {
  id: "q618",
  topicId: "q18",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q618 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "意思表示の到達と受領能力・公示",
  law: "民法97条・98条・98条の2",
  scenario:
    "意思表示に関して、次の記述を判定せよ。",
  lesson: [
    "到達。意思表示は、通知が相手方に到達した時から効力を生じる(97条1項)。相手方が正当な理由なく到達を妨げたときは、通常到達すべき時に到達したとみなす(2項)。",
    "公示と受領能力。相手方を知れないか所在不明なら公示の方法によれる(98条1項)。受領時に意思無能力や未成年者などなら原則対抗できないが、法定代理人が知った後は別(98条の2)。",
  ],
  choices: [
    {
      segments: [
        "意思表示は、表意者が通知を発した後に行為能力の制限を受けたときでも、そのためにその効力を妨げられない。",
      ],
      correct: true,
      reasons: [
        { text: "発信後の制限は影響しないから", correct: true },
        { text: "発信後でも無効になるから", correct: false },
        { text: "到達前なら取り消されるから", correct: false },
      ],
      explanation:
        "その通り(97条3項)。",
    },
    {
      segments: [
        "隔地者に対する意思表示は、",
        "表意者が通知を発した時から、その効力を生ずる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "到達した時から効力を生じるから", correct: true },
        { text: "発信主義が原則だから", correct: false },
        { text: "相手が読んだ時だから", correct: false },
      ],
      explanation:
        "誤り。到達した時からです(97条1項)。",
    },
    {
      segments: [
        "意思表示の相手方が、受けた時に成年被後見人であった場合でも、その法定代理人がその意思表示を知った後は、表意者は、相手方に対抗することができる。",
      ],
      correct: true,
      reasons: [
        { text: "法定代理人が知った後は対抗できるから", correct: true },
        { text: "法定代理人が知っても対抗できないから", correct: false },
        { text: "本人が読めば足りるから", correct: false },
      ],
      explanation:
        "その通り(98条の2)。",
    },
    {
      segments: [
        "公示による意思表示は、表意者に過失がないときは、最後に官報に掲載した日又はこれに代わる掲示を始めた日から2週間を経過した時に、相手方に到達したものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "掲載などから2週間で到達とみなすから", correct: true },
        { text: "掲載した日に到達するから", correct: false },
        { text: "3か月を経過して到達するから", correct: false },
      ],
      explanation:
        "その通り(98条3項)。",
    },
  ],
};
