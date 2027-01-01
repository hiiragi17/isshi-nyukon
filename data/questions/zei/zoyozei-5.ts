import type { Question } from "@/types";

/** q723 贈与税(相続税法21条の6・21条の9・21条の12・28条)。Issue #1302 */
export const zoyozei5: Question = {
  id: "q723",
  topicId: "q77",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q723 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000073_20260401_506AC0000000008",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "贈与税",
  law: "相続税法21条の6・21条の9・21条の12・28条",
  scenario:
    "贈与税に関して判定せよ。",
  lesson: [
    "配偶者控除は、婚姻期間20年以上の夫婦間の居住用不動産などの贈与で、最高2000万円。申告が必要(21条の6)。",
    "相続時精算課税は、特定贈与者ごとに累計2500万円まで控除(21条の12)。届出は撤回できない(21条の9第6項)。",
  ],
  choices: [
    {
      segments: [
        "相続時精算課税適用者は、提出した相続時精算課税の届出書を撤回することができない。",
      ],
      correct: true,
      reasons: [
        { text: "法律で撤回できないと定められているから", correct: true },
        { text: "翌年からはいつでも撤回できるから", correct: false },
        { text: "税務署長の承認があれば撤回できるから", correct: false },
      ],
      explanation:
        "届出は撤回できません。根拠: 21条の9第6項",
    },
    {
      segments: [
        "相続時精算課税の特別控除額は、特定贈与者ごとに、累計で2500万円である。",
      ],
      correct: true,
      reasons: [
        { text: "特定贈与者ごとに2500万円が上限だから", correct: true },
        { text: "贈与者の全員で合わせて2500万円だから", correct: false },
        { text: "毎年2500万円まで控除できるから", correct: false },
      ],
      explanation:
        "特定贈与者ごとに累計2500万円です。根拠: 21条の12第1項",
    },
    {
      segments: [
        "贈与税の配偶者控除は、過去の年に同じ配偶者からの贈与についてこの控除の適用を受けていた場合には、適用を受けることができない。",
      ],
      correct: true,
      reasons: [
        { text: "同じ配偶者からは一度だけだから", correct: true },
        { text: "毎年繰り返し適用できるから", correct: false },
        { text: "10年たてば再び適用できるから", correct: false },
      ],
      explanation:
        "同じ配偶者からの贈与では、一度だけです。根拠: 21条の6第1項",
    },
    {
      segments: [
        "贈与税の配偶者控除は、要件を満たしていれば、",
        "申告書を提出しなくても当然に適用される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "申告書と書類の提出が必要だから", correct: true },
        { text: "自動的に適用されるから", correct: false },
        { text: "市町村への届出で適用されるから", correct: false },
      ],
      explanation:
        "申告書に控除の事項を記載し、書類を添える必要があります。根拠: 21条の6第2項",
    },
  ],
};
