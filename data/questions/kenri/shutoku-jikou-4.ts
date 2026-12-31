import type { Question } from "@/types";

/** q518 取得時効(財産権・中断・担保権の消滅)(民法163条・164条・203条・289条・397条)。Issue #1096 */
export const shutokuJikou4: Question = {
  id: "q518",
  topicId: "q66",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q518 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "取得時効(財産権・中断・担保権の消滅)",
  law: "民法163条・164条・203条・289条・397条",
  scenario:
    "取得時効とその影響について、次の記述を判定せよ。",
  lesson: [
    "対象と中断。所有権以外の財産権も時効取得できる(163条)。占有を任意にやめ、又は他人に奪われると中断する(164条)。占有回収の訴えを提起したときは、占有権は消滅しない(203条ただし書)。",
    "担保権などの消滅。債務者や設定者でない者が抵当不動産を時効取得できる占有をすると、抵当権は消える(397条)。承役地の占有者がそうした占有をすると、地役権は消える(289条)。",
  ],
  choices: [
    {
      segments: [
        "所有権以外の財産権を、自己のためにする意思をもって、平穏かつ公然と行使する者は、20年又は10年を経過した後、その権利を取得する。",
      ],
      correct: true,
      reasons: [
        { text: "所有権以外の財産権も、時効取得できるから", correct: true },
        { text: "時効で取得できるのは、所有権だけだから", correct: false },
        { text: "財産権の取得時効は、30年だから", correct: false },
      ],
      explanation:
        "その通り(163条)。",
    },
    {
      segments: [
        "承役地の占有者が取得時効に必要な要件を具備する占有をしたときは、地役権は、これによって消滅する。",
      ],
      correct: true,
      reasons: [
        { text: "承役地の時効取得で、地役権は消えるから", correct: true },
        { text: "地役権は、どんな場合も残るから", correct: false },
        { text: "地役権は、登記をすると消えないから", correct: false },
      ],
      explanation:
        "その通り(289条)。",
    },
    {
      segments: [
        "占有者が他人に占有を奪われた場合でも、占有回収の訴えを提起したときは、占有権は、消滅しない。",
      ],
      correct: true,
      reasons: [
        { text: "回収の訴えをすれば、占有権は消えないから", correct: true },
        { text: "占有を奪われたら、直ちに終わるから", correct: false },
        { text: "訴えをしても、占有権は戻らないから", correct: false },
      ],
      explanation:
        "その通り(203条ただし書)。",
    },
    {
      segments: [
        "抵当不動産について取得時効に必要な要件を具備する占有をしたのが債務者であっても、",
        "抵当権は、これによって消滅する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "債務者と設定者の占有では、消滅しないから", correct: true },
        { text: "抵当権は、時効では一切消えないから", correct: false },
        { text: "抵当権は、占有があれば必ず消えるから", correct: false },
      ],
      explanation:
        "誤り。消滅するのは、債務者でも設定者でもない者の場合です(397条)。",
    },
  ],
};
