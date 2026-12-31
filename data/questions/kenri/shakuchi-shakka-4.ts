import type { Question } from "@/types";

/** q556 建物賃貸借の更新と転借人(借地借家法26条・28条・34条)。Issue #1196 */
export const shakuchiShakka4: Question = {
  id: "q556",
  topicId: "q20",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q556 参照",
  },
  lawVersion: {
    revisionId: "403AC0000000090_20230614_505AC0000000053",
    verifiedAgainst: "2023-06-14",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2023-06-14)が基準日と一致しないため checked とする。",
  },
  category: "権利関係(民法)",
  topic: "建物賃貸借の更新と転借人",
  law: "借地借家法26条・28条・34条",
  scenario:
    "賃貸人Aと賃借人Bの建物賃貸借に関して、次の記述を判定せよ。",
  lesson: [
    "法定更新。期間の満了の1年前から6月前までに更新しない旨などの通知をしないと、同じ条件で更新したとみなされ、期間は定めがないものとなる(26条1項)。転借人の使用継続は賃借人の使用継続とみなす(3項)。",
    "正当事由と転借人。正当事由は、建物の使用の必要のほか、従前の経過、利用状況、現況、財産上の給付の申出を考慮する(28条)。終了の通知をすると転貸借は通知の日から6月で終了(34条2項)。",
  ],
  choices: [
    {
      segments: [
        "AB間の建物賃貸借が26条1項により更新されたとみなされる場合、",
        "更新後の期間は、従前の賃貸借の期間と同じになる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "更新後は、期間の定めがないものになるから", correct: true },
        { text: "更新後の期間は、常に1年になるから", correct: false },
        { text: "更新後の期間は、常に2年になるから", correct: false },
      ],
      explanation:
        "誤り。条件は同じですが、期間は定めがないものとなります(26条1項ただし書)。",
    },
    {
      segments: [
        "Aが適法に更新をしない旨の通知をした場合でも、期間の満了後に転借人が使用を継続し、Aが遅滞なく異議を述べなかったときは、従前の契約と同じ条件で更新したものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "転借人の使用継続は、賃借人の使用継続とみなされるから", correct: true },
        { text: "通知をした後は、更新されることがないから", correct: false },
        { text: "更新には、書面の合意が必要だから", correct: false },
      ],
      explanation:
        "その通り(26条2項・3項)。",
    },
    {
      segments: [
        "AB間の建物賃貸借が期間の満了で終了する場合に、Aが転借人に終了の通知をしたときは、",
        "建物の転貸借は、その通知の日に直ちに終了する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "通知の日から6月を経過して終了するから", correct: true },
        { text: "通知をしても、転貸借は終了しないから", correct: false },
        { text: "通知の日から1年で終了するから", correct: false },
      ],
      explanation:
        "誤り。通知がされた日から6月を経過することで終了します(34条2項)。",
    },
    {
      segments: [
        "Aの解約の申入れに正当の事由があるかを判断する際には、",
        "Aが明渡しと引換えに財産上の給付をする旨の申出をしたことは、考慮されない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "財産上の給付の申出も考慮されるから", correct: true },
        { text: "正当事由は、不要だから", correct: false },
        { text: "考慮されるのは、建物の現況だけだから", correct: false },
      ],
      explanation:
        "誤り。財産上の給付の申出も考慮します(28条)。",
    },
  ],
};
