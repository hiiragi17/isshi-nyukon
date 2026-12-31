import type { Question } from "@/types";

/** q576 委任の復受任・費用の前払と請負の割合報酬(民法634条・642条・644条の2・649条)。Issue #1196 */
export const ukeoiInin5: Question = {
  id: "q576",
  topicId: "q64",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q576 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "委任の復受任・費用の前払と請負の割合報酬",
  law: "民法634条・642条・644条の2・649条",
  scenario:
    "委任と請負に関して、次の記述を判定せよ。",
  lesson: [
    "委任。受任者は、委任者の許諾か、やむを得ない事由がなければ復受任者を選べない(644条の2第1項)。事務処理に費用が要るときは、受任者の請求で前払をする(649条)。",
    "請負。仕事が完成前に解除された場合などで、可分な部分の給付で注文者が利益を受けるときは、その割合に応じて報酬を請求できる(634条)。注文者が破産したときは、請負人か破産管財人が解除できる。ただし、請負人は仕事の完成後は解除できない(642条1項)。",
  ],
  choices: [
    {
      segments: [
        "受任者は、委任者の許諾を得たとき、又はやむを得ない事由があるときでなければ、復受任者を選任することができない。",
      ],
      correct: true,
      reasons: [
        { text: "原則として自分で処理する必要があるから", correct: true },
        { text: "いつでも自由に選べるから", correct: false },
        { text: "どんな場合も選べないから", correct: false },
      ],
      explanation:
        "その通り(644条の2第1項)。",
    },
    {
      segments: [
        "委任事務を処理するのに費用を要するときでも、委任者は、",
        "受任者から請求を受けても、前払をする義務はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "請求があれば、前払をするから", correct: true },
        { text: "費用は必ず後払だから", correct: false },
        { text: "受任者が負担するから", correct: false },
      ],
      explanation:
        "誤り。受任者の請求があれば前払をします(649条)。",
    },
    {
      segments: [
        "請負が仕事の完成前に解除された場合、可分な部分の給付で注文者が利益を受けるときでも、請負人は、",
        "仕事を完成していない以上、報酬を一切請求することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "利益の割合に応じて請求できるから", correct: true },
        { text: "全額を請求できるから", correct: false },
        { text: "実費だけ請求できるから", correct: false },
      ],
      explanation:
        "誤り。利益の割合に応じて報酬を請求できます(634条2号)。",
    },
    {
      segments: [
        "注文者が破産手続開始の決定を受けたときは、仕事が完成した後でも、",
        "請負人は、請負契約を解除することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "完成後は、請負人から解除できないから", correct: true },
        { text: "いつでも解除できるから", correct: false },
        { text: "管財人は解除できないから", correct: false },
      ],
      explanation:
        "誤り。請負人の解除は、仕事を完成した後はできません(642条1項ただし書)。",
    },
  ],
};
