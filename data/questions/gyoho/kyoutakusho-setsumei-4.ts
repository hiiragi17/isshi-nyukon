import type { Question } from "@/types";

/** q591 供託所等の説明(相手方・時期)(宅建業法35条の2)。Issue #1196 */
export const kyoutakushoSetsumei4: Question = {
  id: "q591",
  topicId: "q37",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q591 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "供託所等の説明(相手方・時期)",
  law: "宅建業法35条の2",
  scenario:
    "宅建業者Aが行う供託所等に関する説明について、次の記述を判定せよ。",
  lesson: [
    "時期と相手。契約が成立するまでの間に説明するようにする(35条の2)。相手方が宅建業者である場合は除かれる。",
    "内容。保証協会の社員でなければ営業保証金を供託した供託所と所在地。社員なら、弁済業務開始日以後は協会の名称や協会の供託所など。",
  ],
  choices: [
    {
      segments: [
        "Aが保証協会の社員である場合、弁済業務開始日以後は、社員である旨、協会の名称、住所及び事務所の所在地、協会の供託所とその所在地を説明するようにする。",
      ],
      correct: true,
      reasons: [
        { text: "社員は協会に関する事項を説明するから", correct: true },
        { text: "営業保証金の供託所を説明するから", correct: false },
        { text: "社員は説明しなくてよいから", correct: false },
      ],
      explanation:
        "その通り(35条の2第2号)。",
    },
    {
      segments: [
        "Aは、供託所等に関する説明を、",
        "契約が成立した後、遅滞なくすれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "成立するまでの間にするから", correct: true },
        { text: "引渡しまででよいから", correct: false },
        { text: "37条書面の交付と同時でよいから", correct: false },
      ],
      explanation:
        "誤り。契約が成立するまでの間です(35条の2)。",
    },
    {
      segments: [
        "取引の相手方が宅建業者である場合でも、Aは、",
        "供託所等に関する説明をするようにしなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相手が業者なら説明の対象外だから", correct: true },
        { text: "業者にも同じだから", correct: false },
        { text: "請求があるときに限るから", correct: false },
      ],
      explanation:
        "誤り。宅建業者に該当する者は除かれます(35条の2)。",
    },
    {
      segments: [
        "Aが保証協会の社員でない場合に説明するのは、",
        "Aの事務所の最寄りの供託所ではなく、売買の対象となる宅地の所在地の最寄りの供託所である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "主たる事務所の最寄りの供託所だから", correct: true },
        { text: "法務局ならどこでもよいから", correct: false },
        { text: "相手方の住所の最寄りだから", correct: false },
      ],
      explanation:
        "誤り。営業保証金を供託した主たる事務所の最寄りの供託所とその所在地です(35条の2第1号)。",
    },
  ],
};
