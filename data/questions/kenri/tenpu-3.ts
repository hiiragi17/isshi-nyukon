import type { Question } from "@/types";

/** q481 付合・加工(権利の消滅と帰属)(民法244条・246条・247条)。Issue #1096 */
export const tenpu3: Question = {
  id: "q481",
  topicId: "q281",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q481 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "付合・加工(権利の消滅と帰属)",
  law: "民法244条・246条・247条",
  scenario:
    "所有者を異にする物が一体となった場合などについて、次の記述を判定せよ。",
  lesson: [
    "共有の割合。付合した動産に主従の区別ができないときは、付合の時の価格の割合で共有する(244条)。",
    "加工と他の権利。加工物は材料の所有者のものだが、工作で生じた価格が材料の価格を著しく超えれば加工者が取得する(246条1項)。所有権が消滅したときは、その物の他の権利も消滅する。元の所有者が合成物の単独所有者や共有者になれば、権利はその物や持分に存続する(247条)。",
  ],
  choices: [
    {
      segments: [
        "付合した動産について主従の区別をすることができないときは、各動産の所有者は、その付合の時における価格の割合に応じて、合成物を共有する。",
      ],
      correct: true,
      reasons: [
        { text: "付合の時の価格の割合で分けるから", correct: true },
        { text: "持分は、常に等しいものになるから", correct: false },
        { text: "合成物は、国庫に帰属するから", correct: false },
      ],
      explanation:
        "その通り(244条)。",
    },
    {
      segments: [
        "他人の動産に工作を加えた場合で、工作によって生じた価格が材料の価格を著しく超えるときは、加工者が加工物の所有権を取得する。",
      ],
      correct: true,
      reasons: [
        { text: "価値の大部分を加工者が生んだ場合だから", correct: true },
        { text: "加工物は、常に材料の所有者のものになるから", correct: false },
        { text: "加工者は、材料を提供しない限り取得できないから", correct: false },
      ],
      explanation:
        "その通り(246条1項ただし書)。",
    },
    {
      segments: [
        "付合によって物の所有権が消滅し、その物の所有者が合成物の共有者となったときは、その物について存する他の権利は、以後その持分について存する。",
      ],
      correct: true,
      reasons: [
        { text: "権利は、元の所有者の持分に移るから", correct: true },
        { text: "その物の権利は、どんな場合もすべて消滅するから", correct: false },
        { text: "権利は、合成物の全体に及ぶから", correct: false },
      ],
      explanation:
        "その通り(247条2項後段)。",
    },
    {
      segments: [
        "付合によって動産の所有権が消滅した場合でも、その物について存した他の権利は、",
        "当然に消滅することはない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "所有権が消滅すれば、他の権利も消滅するから", correct: true },
        { text: "他の権利は、合成物を取得した者が必ず引き継ぐから", correct: false },
        { text: "他の権利が消滅するのは、登記をした場合だけだから", correct: false },
      ],
      explanation:
        "誤り。原則として消滅します(247条1項)。",
    },
  ],
};
