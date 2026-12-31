import type { Question } from "@/types";

/** q517 請負・委任(注文者の指図と委任の終了)(民法636条・646条・654条・655条)。Issue #1096 */
export const ukeoiInin4: Question = {
  id: "q517",
  topicId: "q64",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q517 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "請負・委任(注文者の指図と委任の終了)",
  law: "民法636条・646条・654条・655条",
  scenario:
    "請負と委任について、次の記述を判定せよ。",
  lesson: [
    "請負。注文者の材料の性質や指図で生じた不適合は、請負人が不適当と知りながら告げなかった場合を除き、追完などを請求できない(636条)。",
    "委任。受任者は、受け取った金銭などを委任者に引き渡す(646条1項)。終了後も急迫の事情があれば必要な処分をする(654条)。終了は、相手方に通知したとき、又は相手方が知っていたときでなければ対抗できない(655条)。",
  ],
  choices: [
    {
      segments: [
        "受任者は、委任事務を処理するに当たって受け取った金銭を、委任者に引き渡さなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "受け取った物は、委任者に引き渡すから", correct: true },
        { text: "受け取った金銭は、受任者のものになるから", correct: false },
        { text: "引き渡すのは、委任が終了した時だけだから", correct: false },
      ],
      explanation:
        "その通り(646条1項)。",
    },
    {
      segments: [
        "委任が終了した場合において、急迫の事情があるときは、受任者は、委任者が事務を処理できるようになるまで、必要な処分をしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "急迫の事情では、終了後も処分義務があるから", correct: true },
        { text: "終了すれば、受任者は一切関係がなくなるから", correct: false },
        { text: "処分には、家庭裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "その通り(654条)。",
    },
    {
      segments: [
        "請負人が指図の不適当なことを知りながら告げなかったときは、注文者は、自分の指図によって生じた不適合を理由に、請負人の担保の責任を追及することができる。",
      ],
      correct: true,
      reasons: [
        { text: "知りながら告げない場合は、責任を追及できるから", correct: true },
        { text: "指図が原因なら、常に追及できないから", correct: false },
        { text: "指図の不適合は、請負と関係がないから", correct: false },
      ],
      explanation:
        "その通り(636条ただし書)。",
    },
    {
      segments: [
        "委任の終了事由は、相手方への通知がなく、相手方がこれを知らないときであっても、",
        "これをもってその相手方に対抗することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "通知か相手方の認識がないと、対抗できないから", correct: true },
        { text: "委任の終了は、公告すれば対抗できるから", correct: false },
        { text: "委任の終了は、誰にも対抗できないから", correct: false },
      ],
      explanation:
        "誤り。対抗できません(655条)。",
    },
  ],
};
