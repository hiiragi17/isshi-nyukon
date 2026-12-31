import type { Question } from "@/types";

/** q573 時効の完成猶予(仮差押え・未成年者・夫婦・天災)(民法149条・158条・159条・161条)。Issue #1196 */
export const shoumetsuJikou5: Question = {
  id: "q573",
  topicId: "q44",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q573 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "時効の完成猶予(仮差押え・未成年者・夫婦・天災)",
  law: "民法149条・158条・159条・161条",
  scenario:
    "時効の完成猶予に関して、次の記述を判定せよ。",
  lesson: [
    "仮差押えと仮処分。事由が終了した時から6か月は時効が完成しない(149条)。夫婦の一方が他方に対して持つ権利は、婚姻の解消の時から6か月は完成しない(159条)。",
    "法定代理人がない場合。満了前6か月以内に未成年者や成年被後見人に法定代理人がないときは、能力者となった時や代理人が就職した時から6か月は完成しない(158条1項)。天災などの障害は、消滅した時から3か月(161条)。",
  ],
  choices: [
    {
      segments: [
        "仮差押えがある場合には、その事由が終了した時から6か月を経過するまでの間は、時効は、完成しない。",
      ],
      correct: true,
      reasons: [
        { text: "仮差押えは、終了から6か月の猶予だから", correct: true },
        { text: "時効がただちに更新されるから", correct: false },
        { text: "3か月の猶予だから", correct: false },
      ],
      explanation:
        "その通り(149条1号)。",
    },
    {
      segments: [
        "夫婦の一方が他の一方に対して有する権利については、婚姻の解消の時から6か月を経過するまでの間は、時効は、完成しない。",
      ],
      correct: true,
      reasons: [
        { text: "婚姻の解消から6か月の猶予だから", correct: true },
        { text: "婚姻中は時効が進行しないから", correct: false },
        { text: "解消から1年の猶予だから", correct: false },
      ],
      explanation:
        "その通り(159条)。",
    },
    {
      segments: [
        "時効の期間の満了の時に天災のため裁判上の請求をすることができないときは、",
        "その障害が消滅した時から6か月を経過するまで、時効は、完成しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "天災の場合は3か月だから", correct: true },
        { text: "天災では猶予されないから", correct: false },
        { text: "1年の猶予だから", correct: false },
      ],
      explanation:
        "誤り。障害が消滅した時から3か月です(161条)。",
    },
    {
      segments: [
        "時効の期間の満了前6か月以内の間に未成年者に法定代理人がないときは、法定代理人が就職した時などから6か月を経過するまで、その未成年者に対して時効は完成しない。",
      ],
      correct: true,
      reasons: [
        { text: "法定代理人がない未成年者は保護されるから", correct: true },
        { text: "未成年者は一切時効にかからないから", correct: false },
        { text: "猶予はないから", correct: false },
      ],
      explanation:
        "その通り(158条1項)。",
    },
  ],
};
