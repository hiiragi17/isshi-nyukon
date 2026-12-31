import type { Question } from "@/types";

/** q635 広告規制(宅建業法32条・33条)。Issue #1302 */
export const koukokuKisei6: Question = {
  id: "q635",
  topicId: "q6",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q635 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "広告規制",
  law: "宅建業法32条・33条",
  scenario:
    "宅地建物取引業者の広告に関して、次の記述を判定せよ。",
  lesson: [
    "誇大広告。所在・規模・形質・利用の制限・環境・交通・代金などについて、著しく事実に相違する表示や、著しく有利・優良と誤認させる表示をしてはならない(32条)。",
    "時期。造成や建築の工事完了前は、開発許可や建築確認などの処分があった後でなければ、売買その他の業務の広告をしてはならない(33条)。",
  ],
  choices: [
    {
      segments: [
        "業者は、将来の利用の制限について、著しく事実に相違する表示をしてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "将来の利用制限も対象だから", correct: true },
        { text: "現在の利用制限だけが対象だから", correct: false },
        { text: "利用制限は表示が任意だから", correct: false },
      ],
      explanation:
        "誇大広告の対象には、将来の利用制限も含まれます。根拠: 32条",
    },
    {
      segments: [
        "代金に関する金銭の貸借のあっせんについては、",
        "実際より著しく有利と誤認させる表示をしても、誇大広告の禁止に違反しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "ローンあっせんも誇大広告の対象だから", correct: true },
        { text: "ローンは金融機関の問題だから", correct: false },
        { text: "対象は物件の内容だけだから", correct: false },
      ],
      explanation:
        "代金に関するローンのあっせんも、誇大広告の禁止の対象です。根拠: 32条",
    },
    {
      segments: [
        "造成工事の完了前の宅地について、必要な開発許可の申請をしただけの段階でも、",
        "「許可申請中」と表示すれば、その宅地の売買の広告をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "許可の後でなければ広告できないから", correct: true },
        { text: "申請中と表示すれば認められるから", correct: false },
        { text: "広告は自由だから", correct: false },
      ],
      explanation:
        "許可や確認の後でなければ、広告はできません。根拠: 33条",
    },
    {
      segments: [
        "交通の利便について、実際より著しく優良と誤認させる表示をした場合でも、",
        "損害を受けた者がいなければ、宅建業法に違反しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "表示をした時点で違反になるから", correct: true },
        { text: "被害が出た時に違反になるから", correct: false },
        { text: "交通は対象外だから", correct: false },
      ],
      explanation:
        "表示しただけで違反です。被害は要件ではありません。根拠: 32条",
    },
  ],
};
