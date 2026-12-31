import type { Question } from "@/types";

/** q540 詐害行為取消権(相当価格の処分・返還)(民法424条の2・424条の6・426条)。Issue #1096 */
export const sagaiKoui4: Question = {
  id: "q540",
  topicId: "q271",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q540 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "詐害行為取消権(相当価格の処分・返還)",
  law: "民法424条の2・424条の6・426条",
  scenario:
    "債務者Bの行為についての債権者Aの詐害行為取消請求について、次の記述を判定せよ。",
  lesson: [
    "相当の対価。債務者が相当の対価を得て処分した場合は、隠匿などのおそれ、債務者の意思、受益者の認識の3つがそろうときに限り取り消せる(424条の2)。",
    "返還と期間。取消しとともに財産の返還を請求でき、困難なら価額の償還(424条の6)。債権者が詐害の事実を知った時から2年、行為の時から10年で提訴できなくなる(426条)。",
  ],
  choices: [
    {
      segments: [
        "Aは、受益者に対する詐害行為取消請求において、Bがした行為の取消しとともに、受益者に移転した財産の返還を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "取消しと併せて返還を請求できるから", correct: true },
        { text: "返還は、別の訴えだけでするから", correct: false },
        { text: "取り消せるが、返還は求められないから", correct: false },
      ],
      explanation:
        "その通り(424条の6第1項)。",
    },
    {
      segments: [
        "受益者が、詐害行為によって自己に移転した財産の返還をすることが困難であるときは、Aは、その価額の償還を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "返還が困難なら価額償還だから", correct: true },
        { text: "返還できなければ、請求できないから", correct: false },
        { text: "倍額の償還になるから", correct: false },
      ],
      explanation:
        "その通り(424条の6第1項)。",
    },
    {
      segments: [
        "詐害行為取消請求に係る訴えは、Bが債権者を害することを知って行為をしたことをAが知った時から2年を経過したときは、提起することができない。",
      ],
      correct: true,
      reasons: [
        { text: "知った時から2年の制限があるから", correct: true },
        { text: "期間の制限はないから", correct: false },
        { text: "知った時から5年だから", correct: false },
      ],
      explanation:
        "その通り(426条)。",
    },
    {
      segments: [
        "Bが不動産を相当の対価を得て処分した場合であっても、",
        "受益者がBの隠匿等の処分の意思を知らなくても、Aは、詐害行為取消請求をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "受益者の認識も要件だから", correct: true },
        { text: "相当価格の処分は、常に取り消せるから", correct: false },
        { text: "相当価格の処分は、一切取り消せないから", correct: false },
      ],
      explanation:
        "誤り。受益者がBの隠匿等の意思を知っていたことなどが必要です(424条の2)。",
    },
  ],
};
