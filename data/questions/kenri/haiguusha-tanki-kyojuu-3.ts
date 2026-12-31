import type { Question } from "@/types";

/** q484 配偶者短期居住権(取得の例外と返還)(民法1037条・1040条)。Issue #1096 */
export const haiguushaTankiKyojuu3: Question = {
  id: "q484",
  topicId: "q334",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q484 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "配偶者短期居住権(取得の例外と返還)",
  law: "民法1037条・1040条",
  scenario:
    "被相続人Aの配偶者Bが、相続開始の時にA所有の甲建物に無償で居住していた場合について、次の記述を判定せよ。",
  lesson: [
    "取得しない場合。相続開始の時に甲建物の配偶者居住権を取得したとき、欠格や廃除で相続権を失ったときは、短期居住権を取得しない(1037条1項ただし書)。",
    "消滅の申入れと返還。居住建物について配偶者を含む共同相続人間で遺産分割をすべき場合を除き、建物を取得した者はいつでも消滅の申入れができる(1037条3項)。消滅したら返還する(配偶者居住権の取得で消滅した場合を除く)。配偶者が共有持分を持つ場合は、消滅を理由に返還を求められない(1040条1項)。",
  ],
  choices: [
    {
      segments: [
        "Bが相続人の廃除によって相続権を失ったときは、Bは、配偶者短期居住権を取得しない。",
      ],
      correct: true,
      reasons: [
        { text: "廃除で相続権を失った配偶者は、除かれるから", correct: true },
        { text: "廃除されても、居住していれば必ず取得するから", correct: false },
        { text: "廃除は、配偶者には適用されないから", correct: false },
      ],
      explanation:
        "その通り(1037条1項ただし書)。",
    },
    {
      segments: [
        "Bが相続開始の時に甲建物の配偶者居住権を取得した場合でも、Bは、",
        "配偶者短期居住権も併せて取得する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "配偶者居住権を取得すれば、短期居住権は生じないから", correct: true },
        { text: "配偶者居住権と短期居住権は、必ず同時に持つから", correct: false },
        { text: "配偶者居住権があると、居住そのものができないから", correct: false },
      ],
      explanation:
        "誤り。取得しません(1037条1項ただし書)。",
    },
    {
      segments: [
        "配偶者短期居住権が消滅した場合、Bが甲建物について共有持分を有するときでも、甲建物を取得した者は、",
        "その消滅を理由として、甲建物の返還を求めることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "共有持分があれば、消滅を理由に返還を求められないから", correct: true },
        { text: "短期居住権は、消滅することがないから", correct: false },
        { text: "返還を求められるのは、家庭裁判所だけだから", correct: false },
      ],
      explanation:
        "誤り。求められません(1040条1項ただし書)。",
    },
    {
      segments: [
        "甲建物を含めて遺産の分割をすべき場合でないときでも、甲建物を取得した者は、",
        "配偶者短期居住権の消滅の申入れをすることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "分割をすべき場合でなければ、いつでも申入れできるから", correct: true },
        { text: "消滅の申入れができるのは、Bだけだから", correct: false },
        { text: "短期居住権は、Bが死亡するまで続くから", correct: false },
      ],
      explanation:
        "誤り。いつでも申入れできます(1037条3項)。",
    },
  ],
};
