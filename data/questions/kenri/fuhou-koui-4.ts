import type { Question } from "@/types";

/** q514 不法行為(責任能力・共同不法行為)(民法712条・713条・714条・719条・723条)。Issue #1096 */
export const fuhouKoui4: Question = {
  id: "q514",
  topicId: "q59",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q514 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "不法行為(責任能力・共同不法行為)",
  law: "民法712条・713条・714条・719条・723条",
  scenario:
    "不法行為について、次の記述を判定せよ。",
  lesson: [
    "責任能力と監督者。責任を弁識できない未成年者や精神上の障害で能力を欠く者は責任を負わない(712条・713条)。監督義務者は、義務を怠らなかったなどの場合を除いて責任を負う(714条1項)。",
    "共同と名誉。共同の不法行為者は、連帯して賠償する(719条1項)。名誉毀損では、裁判所は、名誉を回復する処分を命じることができる(723条)。",
  ],
  choices: [
    {
      segments: [
        "数人が共同の不法行為によって他人に損害を加えたときは、各自が連帯してその損害を賠償する責任を負う。",
      ],
      correct: true,
      reasons: [
        { text: "共同の不法行為者は、連帯責任だから", correct: true },
        { text: "各自は、自分の行為の分だけ負うから", correct: false },
        { text: "被害者が選んだ一人だけが負うから", correct: false },
      ],
      explanation:
        "その通り(719条1項)。",
    },
    {
      segments: [
        "責任無能力者がその責任を負わない場合において、監督義務者がその義務を怠らなかったときは、監督義務者は、賠償の責任を負わない。",
      ],
      correct: true,
      reasons: [
        { text: "義務を尽くした監督者は、免責されるから", correct: true },
        { text: "監督者は、常に無過失で責任を負うから", correct: false },
        { text: "監督者は、最初から責任を負わないから", correct: false },
      ],
      explanation:
        "その通り(714条1項ただし書)。",
    },
    {
      segments: [
        "他人の名誉を毀損した者に対しては、裁判所は、被害者の請求により、損害賠償とともに、名誉を回復するのに適当な処分を命ずることができる。",
      ],
      correct: true,
      reasons: [
        { text: "名誉回復の処分は、賠償と併せて命じられるから", correct: true },
        { text: "名誉毀損の救済は、金銭だけだから", correct: false },
        { text: "処分は、賠償をした後は命じられないから", correct: false },
      ],
      explanation:
        "その通り(723条)。",
    },
    {
      segments: [
        "故意又は過失によって一時的に責任を弁識する能力を欠く状態を招き、その間に他人に損害を加えた者も、",
        "賠償の責任を負わない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "自分で招いた状態なら、責任を負うから", correct: true },
        { text: "能力を欠く間の行為は、常に免責だから", correct: false },
        { text: "監督義務者だけが責任を負うから", correct: false },
      ],
      explanation:
        "誤り。責任を負います(713条ただし書)。",
    },
  ],
};
