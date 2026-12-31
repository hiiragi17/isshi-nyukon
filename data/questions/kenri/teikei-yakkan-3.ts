import type { Question } from "@/types";

/** q501 定型約款(定義と変更の手続)(民法548条の2・548条の3・548条の4)。Issue #1096 */
export const teikeiYakkan3: Question = {
  id: "q501",
  topicId: "q290",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q501 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "定型約款(定義と変更の手続)",
  law: "民法548条の2・548条の3・548条の4",
  scenario:
    "定型約款について、次の記述を判定せよ。",
  lesson: [
    "定型取引と表示。定型取引は、不特定多数を相手にし、内容が画一的であることが双方に合理的な取引(548条の2第1項)。合意の前か後の相当期間内に請求があれば、約款の内容を示す。ただし、書面の交付や電磁的記録の提供を済ませていれば不要(548条の3第1項)。",
    "拒否と変更。合意前の請求を拒むと約款は合意とみなされないが、通信障害などの正当な事由があれば別(548条の3第2項)。変更には、548条の2第2項は適用されない(548条の4第4項)。",
  ],
  choices: [
    {
      segments: [
        "定型約款の変更については、相手方の利益を一方的に害する条項を合意しなかったものとみなす規定は、適用されない。",
      ],
      correct: true,
      reasons: [
        { text: "変更には、この規定は適用されないから", correct: true },
        { text: "変更には、約款の規定が一切適用されないから", correct: false },
        { text: "変更後の条項は、常に無効になるから", correct: false },
      ],
      explanation:
        "その通り(548条の4第4項)。",
    },
    {
      segments: [
        "定型約款を記載した書面の交付などをしていない場合でも、定型取引の合意の後は、相手方から相当の期間内に請求があっても、",
        "定型約款の内容を示す必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "書面交付などがなければ、合意後の請求にも応じるから", correct: true },
        { text: "表示は、合意の前の請求に限って必要だから", correct: false },
        { text: "内容は、いつでも示す義務がないから", correct: false },
      ],
      explanation:
        "誤り。示さなければなりません。書面の交付などを済ませていれば不要です(548条の3第1項)。",
    },
    {
      segments: [
        "定型約款準備者が定型取引の合意の前の表示請求を拒んだ理由が、一時的な通信障害の発生などの正当な事由であっても、",
        "定型約款の条項は合意したものとみなされない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "正当な事由がある拒絶は、例外になるから", correct: true },
        { text: "拒絶の理由は、一切問われないから", correct: false },
        { text: "正当な事由があれば、約款全体が無効になるから", correct: false },
      ],
      explanation:
        "誤り。みなされないのは、正当な事由がない拒絶です(548条の3第2項)。",
    },
    {
      segments: [
        "定型取引とは、",
        "ある特定の者が、特定の1人を相手方として個別の内容を交渉して行う取引をいう。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "不特定多数を相手にする画一的な取引をいうから", correct: true },
        { text: "相手が事業者に限られる取引をいうから", correct: false },
        { text: "内容を当事者が毎回決める取引をいうから", correct: false },
      ],
      explanation:
        "誤り。不特定多数が相手の画一的な取引です(548条の2第1項)。",
    },
  ],
};
