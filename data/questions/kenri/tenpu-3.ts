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
    "加工者が材料を出した場合。その価格に工作で生じた価格を加えたものが他人の材料の価格を超えるときに限り、加工者が取得する(246条2項)。",
    "他の権利の行方。所有権が消滅したときは、その物の他の権利も消滅する。元の所有者が合成物の単独所有者や共有者になれば、権利はその物や持分に存続する(247条)。",
  ],
  choices: [
    {
      segments: [
        "他人の動産に工作を加えた者が材料の一部を供したときは、その価格に工作によって生じた価格を加えたものが他人の材料の価格を超える場合に限り、加工者が加工物の所有権を取得する。",
      ],
      correct: true,
      reasons: [
        { text: "自分の材料と工作の価値が、他人の材料を上回る必要があるから", correct: true },
        { text: "材料を少しでも供せば、必ず加工者のものになるから", correct: false },
        { text: "材料を一部供しても、加工者は取得できないから", correct: false },
      ],
      explanation:
        "その通り(246条2項)。",
    },
    {
      segments: [
        "付合によって物の所有権が消滅し、その物の所有者が合成物の単独所有者となったときは、その物について存する他の権利は、以後その合成物について存する。",
      ],
      correct: true,
      reasons: [
        { text: "単独所有者になれば、権利は合成物に移るから", correct: true },
        { text: "他の権利は、単独所有の場合も必ず消滅するから", correct: false },
        { text: "他の権利は、元の物の部分にだけ残るから", correct: false },
      ],
      explanation:
        "その通り(247条2項前段)。",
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
