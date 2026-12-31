import type { Question } from "@/types";

/** q604 営業保証金の取戻し(事由と公告)(宅建業法30条)。Issue #1196 */
export const eigyouHoshoukin4: Question = {
  id: "q604",
  topicId: "q31",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q604 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "営業保証金の取戻し(事由と公告)",
  law: "宅建業法30条",
  scenario:
    "宅建業者Aが営業保証金を取り戻す場合に関して、次の記述を判定せよ。",
  lesson: [
    "取戻しができる事由。有効期間の満了、破産などの届出で免許が失効、死亡や合併消滅、免許の取消し、一部の事務所の廃止で超過したときなど(30条1項)。",
    "公告。原則、権利者に6か月を下らない期間内に申し出るよう公告し、申出がないときに取り戻せる。事由発生から10年を経過すれば不要(2項)。",
  ],
  choices: [
    {
      segments: [
        "Aが宅建業を廃止して免許が効力を失った場合、Aは、営業保証金を取り戻すことができる。",
      ],
      correct: true,
      reasons: [
        { text: "廃業の届出で免許が失効すると取戻し事由になるから", correct: true },
        { text: "廃業の場合は供託所が保管し続けるから", correct: false },
        { text: "新たな免許が必要だから", correct: false },
      ],
      explanation:
        "その通り(30条1項・11条2項)。",
    },
    {
      segments: [
        "Aは、主たる事務所を移転して、移転後の最寄りの供託所に新たに供託した場合、移転前の供託所の営業保証金を、公告をせずに取り戻すことができる。",
      ],
      correct: true,
      reasons: [
        { text: "移転に伴う取戻しは公告が不要だから", correct: true },
        { text: "公告が必要だから", correct: false },
        { text: "移転前の分は取り戻せないから", correct: false },
      ],
      explanation:
        "その通り(30条2項のかっこ書)。",
    },
    {
      segments: [
        "Aが一部の事務所を廃止して営業保証金の額が政令の額を超えた場合、",
        "Aは、超過額を、公告をしないで直ちに取り戻すことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "原則として公告が必要だから", correct: true },
        { text: "超過額は常に公告不要だから", correct: false },
        { text: "取り戻せないから", correct: false },
      ],
      explanation:
        "誤り。超過額の取戻しも、原則として公告をして申出がないことが必要です(30条2項)。",
    },
    {
      segments: [
        "取戻しの事由が生じた時から10年を経過したときは、Aは、公告をせずに営業保証金を取り戻すことができる。",
      ],
      correct: true,
      reasons: [
        { text: "10年経過で公告が不要になるから", correct: true },
        { text: "取戻し権が消えるから", correct: false },
        { text: "公告の期間が短くなるだけだから", correct: false },
      ],
      explanation:
        "その通り(30条2項ただし書)。",
    },
  ],
};
