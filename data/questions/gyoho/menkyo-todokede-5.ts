import type { Question } from "@/types";

/** q606 廃業等の届出(届出義務者・期限・失効)(宅建業法11条)。Issue #1196 */
export const menkyoTodokede5: Question = {
  id: "q606",
  topicId: "q72",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q606 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "廃業等の届出(届出義務者・期限・失効)",
  law: "宅建業法11条",
  scenario:
    "宅建業者の廃業等の届出に関して、次の記述を判定せよ。",
  lesson: [
    "期限。死亡などに当たれば30日以内に届け出る。死亡の場合は、その事実を知った日から数える(11条1項)。",
    "効力。破産、合併以外の解散、廃業の届出があると免許は失効する(11条2項)。",
  ],
  choices: [
    {
      segments: [
        "宅建業者である個人が死亡した場合、その相続人は、死亡の事実を知った日から30日以内に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "相続人は知った日から30日以内だから", correct: true },
        { text: "死亡の日から30日以内だから", correct: false },
        { text: "相続の放棄をすれば不要だから", correct: false },
      ],
      explanation:
        "その通り(11条1項1号)。",
    },
    {
      segments: [
        "宅建業者について破産手続開始の決定があった場合、",
        "免許は、破産手続開始の決定の日に自動的に失効し、届出は要らない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "破産管財人の届出で失効するから", correct: true },
        { text: "決定と同時に失効するから", correct: false },
        { text: "業者本人の届出で失効するから", correct: false },
      ],
      explanation:
        "誤り。破産管財人が届け出て、その届出で免許が失効します(11条1項3号・2項)。",
    },
    {
      segments: [
        "宅建業を廃止した場合の届出は、",
        "廃止の日から90日以内にすれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "30日以内だから", correct: true },
        { text: "期限の定めがないから", correct: false },
        { text: "翌年度の更新時でよいから", correct: false },
      ],
      explanation:
        "誤り。30日以内です(11条1項)。",
    },
    {
      segments: [
        "法人である宅建業者が合併により消滅した場合、",
        "存続する法人の代表役員が、消滅した日から30日以内に届け出る。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "消滅した法人を代表する役員であった者が届け出るから", correct: true },
        { text: "存続会社の代表者が届け出るから", correct: false },
        { text: "清算人が届け出るから", correct: false },
      ],
      explanation:
        "誤り。消滅した法人を代表する役員であった者です(11条1項2号)。",
    },
  ],
};
