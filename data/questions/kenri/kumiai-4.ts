import type { Question } from "@/types";

/** q509 組合(加入・脱退・解散)(民法672条・677条の2・680条の2・683条)。Issue #1096 */
export const kumiai4: Question = {
  id: "q509",
  topicId: "q284",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q509 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "組合(加入・脱退・解散)",
  law: "民法672条・677条の2・680条の2・683条",
  scenario:
    "A、B及びCが組合契約を締結している場合などについて、次の記述を判定せよ。",
  lesson: [
    "加入と脱退の責任。新たな加入者は、加入前に生じた組合の債務を弁済する責任を負わない(677条の2第2項)。脱退者は、脱退前の債務を、従前の責任の範囲内で弁済する責任を負う(680条の2第1項)。",
    "辞任と解散。組合契約で業務の決定と執行を委任された組合員は、正当な事由がなければ辞任できない(672条1項)。やむを得ない事由があるときは、各組合員は解散を請求できる(683条)。",
  ],
  choices: [
    {
      segments: [
        "脱退した組合員は、その脱退前に生じた組合の債務について、従前の責任の範囲内でこれを弁済する責任を負う。",
      ],
      correct: true,
      reasons: [
        { text: "脱退しても、前の債務の責任は残るから", correct: true },
        { text: "脱退と同時に、すべての責任を免れるから", correct: false },
        { text: "脱退後は、債務の全額を一人で負うから", correct: false },
      ],
      explanation:
        "その通り(680条の2第1項)。",
    },
    {
      segments: [
        "組合の成立後に加入した組合員は、",
        "加入前に生じた組合の債務についても、これを弁済する責任を負う。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "加入前の債務は、弁済の責任を負わないから", correct: true },
        { text: "加入した者は、全債務を引き継ぐから", correct: false },
        { text: "加入には、全員の同意が不要だから", correct: false },
      ],
      explanation:
        "誤り。責任を負いません(677条の2第2項)。",
    },
    {
      segments: [
        "組合契約の定めにより業務の決定及び執行を委任された組合員は、",
        "正当な事由がなくても、いつでも辞任することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "辞任には、正当な事由が必要だから", correct: true },
        { text: "委任は、いつでも自由にやめられるから", correct: false },
        { text: "委任された者は、一切辞任できないから", correct: false },
      ],
      explanation:
        "誤り。正当な事由が必要です(672条1項)。",
    },
    {
      segments: [
        "やむを得ない事由があるときでも、",
        "各組合員は、組合の解散を請求することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "やむを得ない事由があれば、解散を請求できるから", correct: true },
        { text: "解散は、総組合員の同意に限られるから", correct: false },
        { text: "解散の請求は、業務執行者だけができるから", correct: false },
      ],
      explanation:
        "誤り。請求できます(683条)。",
    },
  ],
};
