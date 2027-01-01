import type { Question } from "@/types";

/** q698 クーリングオフ(宅建業法37条の2)。Issue #1302 */
export const coolingOffHyoushiki5: Question = {
  id: "q698",
  topicId: "q78",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q698 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "クーリングオフ",
  law: "宅建業法37条の2",
  scenario:
    "宅建業者Aが自ら売主となる宅地の売買で、買主Bが事務所等以外の場所で申込みをし、クーリングオフをする場合に関して判定せよ。",
  lesson: [
    "申込みの撤回や解除をしたとき、Aは損害賠償や違約金を請求できない(37条の2第1項)。受け取った手付金などは速やかに返す(3項)。",
    "この規定に反して、買主に不利な特約は無効(4項)。",
  ],
  choices: [
    {
      segments: [
        "Bがクーリングオフをした場合、Aは、その撤回や解除に伴う損害賠償を請求することができない。",
      ],
      correct: true,
      reasons: [
        { text: "撤回や解除に伴う損害賠償は請求できないと定められているから", correct: true },
        { text: "実際の損害は請求できるから", correct: false },
        { text: "手付の額までは請求できるから", correct: false },
      ],
      explanation:
        "クーリングオフされても、損害賠償は請求できません。根拠: 37条の2第1項",
    },
    {
      segments: [
        "Bがクーリングオフをした場合、Aは、受領した手付金その他の金銭を、速やかに返還しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "受領した金銭は速やかに返す義務があるから", correct: true },
        { text: "損害の額を差し引いて返すから", correct: false },
        { text: "違約金を差し引いて返すから", correct: false },
      ],
      explanation:
        "受け取った金銭は、すぐに返します。根拠: 37条の2第3項",
    },
    {
      segments: [
        "「クーリングオフをした場合はBが違約金を支払う」という特約は、Bが承諾していても無効である。",
      ],
      correct: true,
      reasons: [
        { text: "買主に不利な特約は無効だから", correct: true },
        { text: "Bが承諾すれば有効だから", correct: false },
        { text: "手付の範囲内なら有効だから", correct: false },
      ],
      explanation:
        "買主に不利な特約は、承諾があっても無効です。根拠: 37条の2第4項",
    },
    {
      segments: [
        "Bがクーリングオフをするには、",
        "Aの承諾を得なければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "クーリングオフはBが書面で行え、Aの承諾は要らないから", correct: true },
        { text: "Aが同意しない限り効力が生じないから", correct: false },
        { text: "宅建士の立会いが必要だから", correct: false },
      ],
      explanation:
        "クーリングオフに、相手の承諾は要りません。根拠: 37条の2第1項",
    },
  ],
};
