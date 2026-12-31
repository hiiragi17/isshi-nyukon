import type { Question } from "@/types";

/** q593 広告の開始時期と契約締結の時期の制限(宅建業法32条・33条・36条)。Issue #1196 */
export const koukokuKisei5: Question = {
  id: "q593",
  topicId: "q6",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q593 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "広告の開始時期と契約締結の時期の制限",
  law: "宅建業法32条・33条・36条",
  scenario:
    "宅建業者の広告と契約の制限に関して、次の記述を判定せよ。",
  lesson: [
    "広告。工事の完了前は、必要な開発許可や建築確認などの処分があった後でなければ、その物件の売買などの広告ができない(33条)。",
    "契約。同じく処分の前は、自ら当事者や代理人として売買・交換の契約を締結したり、媒介したりできない(36条)。貸借は36条の対象にない。",
  ],
  choices: [
    {
      segments: [
        "建築確認の申請中の未完成の建物について、宅建業者は、その売買の媒介をすることもできない。",
      ],
      correct: true,
      reasons: [
        { text: "確認の前は媒介もできないから", correct: true },
        { text: "媒介は制限されないから", correct: false },
        { text: "申請中なら可能だから", correct: false },
      ],
      explanation:
        "その通り(36条)。",
    },
    {
      segments: [
        "建築確認を受ける前の未完成の建物について、",
        "宅建業者は、貸借の媒介をして契約を成立させることもできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "36条は貸借を対象にしていないから", correct: true },
        { text: "貸借も制限されるから", correct: false },
        { text: "貸借は免許が不要だから", correct: false },
      ],
      explanation:
        "誤り。36条の対象は売買と交換です。貸借の媒介は禁じられていません。",
    },
    {
      segments: [
        "必要な開発許可を受ける前の造成工事中の宅地について、",
        "「許可申請中」と表示すれば、売買の広告をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "処分があった後でなければ広告できないから", correct: true },
        { text: "表示すれば可能だから", correct: false },
        { text: "予告広告は自由だから", correct: false },
      ],
      explanation:
        "誤り。許可などの処分があった後でなければ広告できません(33条)。",
    },
    {
      segments: [
        "宅地の広告をする場合、",
        "環境や交通の利便については、実際より著しく優良と誤認させる表示をすることも禁じられていない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "環境や交通の利便も対象だから", correct: true },
        { text: "利便は対象外だから", correct: false },
        { text: "口頭の説明があればよいから", correct: false },
      ],
      explanation:
        "誤り。環境・交通その他の利便も対象です(32条)。",
    },
  ],
};
