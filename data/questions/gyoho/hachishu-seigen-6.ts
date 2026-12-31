import type { Question } from "@/types";

/** q644 8種制限(手付・保全措置)(宅建業法39条・41条)。Issue #1302 */
export const hachishuSeigen6: Question = {
  id: "q644",
  topicId: "q17",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q644 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "8種制限(手付・保全措置)",
  law: "宅建業法39条・41条",
  scenario:
    "宅地建物取引業者Aが自ら売主となり、宅建業者でないBに建築工事完了前の建物(代金4,000万円)を売る場合に関して、次の記述を判定せよ。",
  lesson: [
    "手付。自ら売主の業者は、代金の2割を超える手付を受領できない。手付はどんな性質でも解約手付で、相手方の履行着手後は解除できない(39条)。",
    "保全。完了前の物件は、手付金等が代金の5%以下かつ政令で定める額以下などのときを除き、保全措置の後でなければ受領できない(41条1項)。",
  ],
  choices: [
    {
      segments: [
        "Aは、1,000万円の手付金を受領することはできない。",
      ],
      correct: true,
      reasons: [
        { text: "代金の2割は800万円だから", correct: true },
        { text: "保全措置をすれば受領できるから", correct: false },
        { text: "手付に上限はないから", correct: false },
      ],
      explanation:
        "4,000万円の2割は800万円です。これを超える手付は受け取れません。根拠: 39条1項",
    },
    {
      segments: [
        "Bは、Aが契約の履行に着手するまでは、手付を放棄して契約を解除することができる。",
      ],
      correct: true,
      reasons: [
        { text: "相手方の着手までは解除できるから", correct: true },
        { text: "手付の性質の定めがなければできないから", correct: false },
        { text: "Bが着手すると解除できないから", correct: false },
      ],
      explanation:
        "相手のAが着手するまでは、手付を放棄して解除できます。根拠: 39条2項",
    },
    {
      segments: [
        "Aは、手付金500万円を受領するには、原則として、保全措置を講じた後でなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "代金の5%の200万円を超えるから", correct: true },
        { text: "2割以下なら保全は不要だから", correct: false },
        { text: "工事前は保全が不要だから", correct: false },
      ],
      explanation:
        "500万円は代金の5%を超えます。保全措置が先です。根拠: 41条1項",
    },
    {
      segments: [
        "Aが手付金を受領した後、Bが履行に着手していない段階で、",
        "Aは、手付の額だけを返還して、契約を解除することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "Aは倍額を現実に提供する必要があるから", correct: true },
        { text: "返還だけで足りるから", correct: false },
        { text: "Bの同意があれば返還だけでよいから", correct: false },
      ],
      explanation:
        "Aから解除するには、倍額を現実に提供します。根拠: 39条2項",
    },
  ],
};
