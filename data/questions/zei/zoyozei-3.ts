import type { Question } from "@/types";

/** q681 贈与税(相続税法21条の6・21条の9)。Issue #1302 */
export const zoyozei3: Question = {
  id: "q681",
  topicId: "q77",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q681 参照",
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
  law: "相続税法21条の6・21条の9",
  scenario:
    "贈与税の配偶者控除と相続時精算課税に関して判定せよ。",
  lesson: [
    "配偶者控除。婚姻20年以上の配偶者からの居住用不動産などの贈与で、最高2,000万円を控除。申告書の提出が必要(21条の6)。",
    "相続時精算課税。60歳以上の者から18歳以上の推定相続人等への贈与で選べる。選ぶとその贈与者からの贈与はその後ずっとこの方式で、撤回できない(21条の9)。",
  ],
  choices: [
    {
      segments: [
        "贈与税の配偶者控除の額は、最高2,000万円である。",
      ],
      correct: true,
      reasons: [
        { text: "配偶者控除の限度は2,000万円だから", correct: true },
        { text: "110万円だから", correct: false },
        { text: "2,500万円だから", correct: false },
      ],
      explanation:
        "配偶者控除は、最高2,000万円です。根拠: 21条の6第1項",
    },
    {
      segments: [
        "相続時精算課税を選択できる贈与者は、贈与の年の1月1日において、",
        "65歳以上である者に限られる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "贈与者は60歳以上でよいから", correct: true },
        { text: "70歳以上だから", correct: false },
        { text: "年齢の制限はないから", correct: false },
      ],
      explanation:
        "贈与する人は、1月1日時点で60歳以上なら対象です。根拠: 21条の9第1項",
    },
    {
      segments: [
        "贈与税の配偶者控除は、",
        "要件を満たしていれば、申告書を提出しなくても当然に適用される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "申告書の提出が適用の条件だから", correct: true },
        { text: "税務署長の承認が条件だから", correct: false },
        { text: "市町村への届出で足りるから", correct: false },
      ],
      explanation:
        "配偶者控除を受けるには、申告書の提出が必要です。根拠: 21条の6第2項",
    },
    {
      segments: [
        "相続時精算課税の届出をした者は、翌年以後の特定贈与者からの贈与については、",
        "年ごとに暦年課税か精算課税かを選び直すことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "届出の年分以後は精算課税で計算するから", correct: true },
        { text: "税務署の承認があれば戻せるから", correct: false },
        { text: "5年ごとに選び直せるから", correct: false },
      ],
      explanation:
        "一度選ぶと、その人からの贈与はずっと精算課税です。根拠: 21条の9第3項",
    },
  ],
};
