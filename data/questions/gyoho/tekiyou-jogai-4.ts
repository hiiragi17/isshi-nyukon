import type { Question } from "@/types";

/** q528 適用の除外(信託会社と国等)(宅建業法77条・78条)。Issue #1096 */
export const tekiyouJogai4: Question = {
  id: "q528",
  topicId: "q296",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q528 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "適用の除外(信託会社と国等)",
  law: "宅建業法77条・78条",
  scenario:
    "宅地建物取引業法の適用について、次の記述を判定せよ。",
  lesson: [
    "信託会社。免許の規定(3条〜7条)などは適用せず、その他は国土交通大臣の免許業者とみなして適用する(77条1項・2項)。営むときは国土交通大臣に届け出る(同条3項)。",
    "国等と業者間。国と地方公共団体には適用しない(78条1項)。業者間の取引には、33条の2と37条の2から43条までを適用しない(同条2項)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業を営む信託会社については、適用しないとされる規定を除き、国土交通大臣の免許を受けた宅地建物取引業者とみなして、宅地建物取引業法の規定が適用される。",
      ],
      correct: true,
      reasons: [
        { text: "信託会社は、大臣免許の業者とみなされるから", correct: true },
        { text: "信託会社には、宅建業法が一切適用されないから", correct: false },
        { text: "信託会社は、知事免許の業者とみなされるから", correct: false },
      ],
      explanation:
        "その通り(77条2項)。",
    },
    {
      segments: [
        "宅地建物取引業者どうしの宅地の売買では、",
        "重要事項の説明に関する35条の規定も適用されない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "業者間でも、35条は除外されていないから", correct: true },
        { text: "業者間では、宅建業法の全部が適用されないから", correct: false },
        { text: "業者間では、免許が不要だから", correct: false },
      ],
      explanation:
        "誤り。除外されるのは33条の2と37条の2〜43条です(78条2項)。",
    },
    {
      segments: [
        "国や地方公共団体と宅地の売買をする宅地建物取引業者にも、",
        "宅地建物取引業法は、一切適用されない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "適用しないのは、国と地方公共団体だけだから", correct: true },
        { text: "国との取引は、民法も適用されないから", correct: false },
        { text: "国との取引は、免許が不要だから", correct: false },
      ],
      explanation:
        "誤り。業者には適用されます(78条1項)。",
    },
    {
      segments: [
        "宅地建物取引業を営もうとする信託会社は、",
        "国土交通大臣に届け出る必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "届出が必要だから", correct: true },
        { text: "信託会社は、営業できないから", correct: false },
        { text: "信託会社は、知事の免許を受けるから", correct: false },
      ],
      explanation:
        "誤り。届出が必要です(77条3項)。",
    },
  ],
};
