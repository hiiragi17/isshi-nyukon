import type { Question } from "@/types";

/** q645 営業保証金(宅建業法25条・28条・30条)。Issue #1302 */
export const eigyouHoshoukin5: Question = {
  id: "q645",
  topicId: "q31",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q645 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "営業保証金",
  law: "宅建業法25条・28条・30条",
  scenario:
    "宅地建物取引業者の営業保証金に関して、次の記述を判定せよ。",
  lesson: [
    "供託と開始。主たる事務所の最寄りの供託所に供託し、免許権者に届け出た後でなければ事業を開始できない(25条)。",
    "不足と取戻し。還付で不足したときは、不足の通知を受けた日から2週間以内に不足額を供託し、2週間以内に届け出る(28条)。取戻しには原則として公告が必要(30条2項)。",
  ],
  choices: [
    {
      segments: [
        "業者は、営業保証金を供託した旨の届出をした後でなければ、その事業を開始してはならない。",
      ],
      correct: true,
      reasons: [
        { text: "届出が開始の条件だから", correct: true },
        { text: "供託だけで開始できるから", correct: false },
        { text: "免許を受ければ開始できるから", correct: false },
      ],
      explanation:
        "供託して届け出てから、事業を始めます。根拠: 25条5項",
    },
    {
      segments: [
        "営業保証金の還付で不足額が生じた場合、業者は、",
        "不足が生じた日から1か月以内に不足額を供託すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "不足の通知を受けた日から2週間以内に供託するから", correct: true },
        { text: "不足が生じた日から2週間以内に供託するから", correct: false },
        { text: "次の事業年度でよいから", correct: false },
      ],
      explanation:
        "不足の通知を受けた日から2週間以内に供託します。不足が生じた日からではありません。根拠: 28条1項、営業保証金規則5条",
    },
    {
      segments: [
        "営業保証金は、",
        "金銭でのみ供託でき、有価証券をもって充てることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "有価証券でも充てられるから", correct: true },
        { text: "現金しか認められないから", correct: false },
        { text: "保険証券だけだから", correct: false },
      ],
      explanation:
        "国債などの有価証券も使えます。根拠: 25条3項",
    },
    {
      segments: [
        "営業保証金を取り戻すことができる場合であっても、",
        "いかなるときも、公告をしなければ取り戻すことはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "事由発生から10年経過で公告不要だから", correct: true },
        { text: "公告は常に必要だから", correct: false },
        { text: "公告は一度もいらないから", correct: false },
      ],
      explanation:
        "取戻し事由の発生から10年が過ぎれば、公告は不要です。根拠: 30条2項ただし書",
    },
  ],
};
