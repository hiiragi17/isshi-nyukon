import type { Question } from "@/types";

/** q546 買戻し(共有持分と費用)(民法583条〜585条)。Issue #1096 */
export const kaimodoshi4: Question = {
  id: "q546",
  topicId: "q274",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q546 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "買戻し(共有持分と費用)",
  law: "民法583条〜585条",
  scenario:
    "不動産の買戻しについて、次の記述を判定せよ。",
  lesson: [
    "費用。買主が支出した費用は、占有者の費用償還の規定に従って償還する。有益費は、裁判所が期限を許与できる(583条2項)。",
    "共有持分。持分の買戻特約付売買の後に分割や競売があれば、買主が受けるべき部分や代金について買戻しができる。売主に通知せずにした分割・競売は対抗できない(584条)。共有者の分割請求で買主が競落したときは、持分のみの買戻しはできない(585条2項)。",
  ],
  choices: [
    {
      segments: [
        "不動産の共有者の一人が買戻しの特約を付してその持分を売却した後に、その不動産の競売があったときは、売主は、買主が受け、又は受けるべき代金について、買戻しをすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "代金についても買戻しができるから", correct: true },
        { text: "競売があれば買戻しはできないから", correct: false },
        { text: "他の共有者だけが買い戻せるから", correct: false },
      ],
      explanation:
        "その通り(584条本文)。",
    },
    {
      segments: [
        "不動産の共有者の一人が買戻しの特約を付してその持分を売却した後に、売主に通知をしないでした分割及び競売は、売主に対抗することができない。",
      ],
      correct: true,
      reasons: [
        { text: "通知なしの分割・競売は対抗できないから", correct: true },
        { text: "通知は不要だから", correct: false },
        { text: "登記があれば対抗できるから", correct: false },
      ],
      explanation:
        "その通り(584条ただし書)。",
    },
    {
      segments: [
        "買戻しの際の有益費の償還については、裁判所は、売主の請求により、相当の期限を許与することができる。",
      ],
      correct: true,
      reasons: [
        { text: "有益費は期限の許与ができるから", correct: true },
        { text: "期限の許与はできないから", correct: false },
        { text: "有益費は償還しないから", correct: false },
      ],
      explanation:
        "その通り(583条2項ただし書)。",
    },
    {
      segments: [
        "他の共有者が分割を請求したことにより、持分の買主が競売における買受人となったときは、売主は、",
        "その持分のみについて、買戻しをすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "持分のみの買戻しはできないから", correct: true },
        { text: "持分は常に分けて買い戻せるから", correct: false },
        { text: "買戻権は消滅するから", correct: false },
      ],
      explanation:
        "誤り。持分のみの買戻しはできません(585条2項)。",
    },
  ],
};
