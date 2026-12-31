import type { Question } from "@/types";

/** q640 事務所・案内所の規制(宅建業法31条の3・46条)。Issue #1302 */
export const jimushoAnnaijo6: Question = {
  id: "q640",
  topicId: "q33",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q640 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "事務所・案内所の規制",
  law: "宅建業法31条の3・46条",
  scenario:
    "宅地建物取引業者の事務所と専任の宅地建物取引士に関して、次の記述を判定せよ。",
  lesson: [
    "設置。事務所等ごとに、省令で定める数の成年の専任の宅建士を置く。抵触する事務所を開設してはならず、抵触するに至ったら2週間以内に措置を執る(31条の3)。",
    "みなし。業者(法人は役員)が宅建士で、自ら主として従事する事務所では専任の宅建士とみなす(31条の3第2項)。事務所ごとに報酬額を掲示する(46条4項)。",
  ],
  choices: [
    {
      segments: [
        "法人である業者の役員が宅地建物取引士である場合、その者が自ら主として業務に従事する事務所では、その者は専任の宅建士とみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "役員のみなし規定があるから", correct: true },
        { text: "役員は専任になれないから", correct: false },
        { text: "届け出た場合に限られるから", correct: false },
      ],
      explanation:
        "主として従事する役員は、専任として数えます。根拠: 31条の3第2項",
    },
    {
      segments: [
        "既存の事務所が専任の宅地建物取引士の法定数を欠くに至った場合、業者は、",
        "1か月以内に、必要な措置を執れば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "2週間以内に措置が必要だから", correct: true },
        { text: "1か月以内が原則だから", correct: false },
        { text: "3か月以内が原則だから", correct: false },
      ],
      explanation:
        "欠員が出たら、2週間以内に補います。根拠: 31条の3第3項",
    },
    {
      segments: [
        "専任の宅地建物取引士の法定数を欠く事務所であっても、",
        "業者は、開設した後、2週間以内に補充すれば開設することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "要件に抵触する事務所は開設できないから", correct: true },
        { text: "開設後の補充が認められるから", correct: false },
        { text: "届出をすれば開設できるから", correct: false },
      ],
      explanation:
        "足りない状態の事務所は、そもそも開設できません。根拠: 31条の3第3項",
    },
    {
      segments: [
        "業者は、国土交通大臣が定めた報酬の額を、",
        "主たる事務所にのみ掲示すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "事務所ごとに掲示するから", correct: true },
        { text: "掲示は不要だから", correct: false },
        { text: "案内所だけに掲示するから", correct: false },
      ],
      explanation:
        "報酬額は、事務所ごとに見やすい場所へ掲示します。根拠: 46条4項",
    },
  ],
};
