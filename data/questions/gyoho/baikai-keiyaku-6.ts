import type { Question } from "@/types";

/** q642 媒介契約(一般・専任・専属専任)(宅建業法34条の2)。Issue #1302 */
export const baikaiKeiyaku6: Question = {
  id: "q642",
  topicId: "q14",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q642 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "媒介契約(一般・専任・専属専任)",
  law: "宅建業法34条の2",
  scenario:
    "宅地建物取引業者Aが宅地の売主Bと媒介契約を締結する場合に関して、次の記述を判定せよ。",
  lesson: [
    "専任。専任媒介の有効期間は3か月まで。指定流通機構への登録と、2週間に1回以上(専属専任は1週間に1回以上)の報告が必要(34条の2)。",
    "報告と特約。申込みがあれば遅滞なく依頼者に報告する(8項)。専任の期間・登録・報告などの規定に反する特約は無効(10項)。",
  ],
  choices: [
    {
      segments: [
        "媒介契約の目的物である宅地の売買の申込みがあったときは、Aは、遅滞なく、その旨をBに報告しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "申込みの報告は媒介契約全般の義務だから", correct: true },
        { text: "専任媒介だけの義務だから", correct: false },
        { text: "契約成立後に報告すればよいから", correct: false },
      ],
      explanation:
        "申込みがあれば、すぐBに知らせます。根拠: 34条の2第8項",
    },
    {
      segments: [
        "Aが専任媒介契約でBに交付する34条の2の書面には、指定流通機構への登録に関する事項を記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "書面の必要記載事項だから", correct: true },
        { text: "登録は任意だから", correct: false },
        { text: "一般媒介の書面に限られるから", correct: false },
      ],
      explanation:
        "登録に関する事項も、書面に書きます。根拠: 34条の2第1項6号",
    },
    {
      segments: [
        "専任媒介契約で、有効期間を6か月と定めた場合、",
        "その契約は全体が無効となる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "期間が3か月に短縮されるから", correct: true },
        { text: "6か月で有効だから", correct: false },
        { text: "期間が定まらないから", correct: false },
      ],
      explanation:
        "長すぎる期間は、3か月になります。契約全体は無効ではありません。根拠: 34条の2第3項",
    },
    {
      segments: [
        "専属専任媒介契約では、Aは、Bに対し、業務の処理状況を1週間に1回以上報告しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "専属専任は週1回以上だから", correct: true },
        { text: "2週間に1回で足りるから", correct: false },
        { text: "月1回で足りるから", correct: false },
      ],
      explanation:
        "専属専任は、1週間に1回以上の報告が必要です。根拠: 34条の2第9項",
    },
  ],
};
