import type { Question } from "@/types";

/** q572 賃貸借の期間と終了(存続期間・解約の申入れ・通知)(民法604条・615条・617条・619条)。Issue #1196 */
export const chintaishaku5: Question = {
  id: "q572",
  topicId: "q43",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q572 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "賃貸借の期間と終了(存続期間・解約の申入れ・通知)",
  law: "民法604条・615条・617条・619条",
  scenario:
    "民法の賃貸借(借地借家法の適用はないものとする)に関して、次の記述を判定せよ。",
  lesson: [
    "期間。存続期間は50年を超えることができず、更新する場合も更新の時から50年まで(604条)。期間を定めないときは各当事者がいつでも解約の申入れができる(617条1項)。",
    "通知と黙示の更新。賃借物が修繕を要するときは、賃借人は遅滞なく通知する。ただし賃貸人が既に知っていればよい(615条)。期間満了後も使用を続け、賃貸人が知りながら異議を述べないと、同じ条件で更新したものと推定する(619条1項)。",
  ],
  choices: [
    {
      segments: [
        "賃貸借の存続期間は、",
        "契約で定めれば、60年とすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "50年を超えることはできないから", correct: true },
        { text: "20年が上限だから", correct: false },
        { text: "期間の上限はないから", correct: false },
      ],
      explanation:
        "誤り。長い期間を定めても50年になります(604条1項)。",
    },
    {
      segments: [
        "期間を定めなかった土地の賃貸借は、解約の申入れの日から1年を経過することによって終了する。",
      ],
      correct: true,
      reasons: [
        { text: "土地の賃貸借は、1年の経過で終了するから", correct: true },
        { text: "3か月で終了するから", correct: false },
        { text: "直ちに終了するから", correct: false },
      ],
      explanation:
        "その通り(617条1項1号)。",
    },
    {
      segments: [
        "賃借物が修繕を要するときは、賃貸人が既にこれを知っている場合であっても、",
        "賃借人は、遅滞なく賃貸人に通知しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "賃貸人が既に知っていれば、通知はいらないから", correct: true },
        { text: "通知は常に必要だから", correct: false },
        { text: "通知の義務はないから", correct: false },
      ],
      explanation:
        "誤り。賃貸人が既に知っているときは、通知は不要です(615条ただし書)。",
    },
    {
      segments: [
        "賃貸借の期間の満了後に賃借人が使用を続け、賃貸人がこれを知りながら異議を述べないときは、",
        "賃貸借は当然に終了し、更新は推定されない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "同じ条件で更新したものと推定されるから", correct: true },
        { text: "期間だけ10年になるから", correct: false },
        { text: "新たな書面が必要だから", correct: false },
      ],
      explanation:
        "誤り。従前と同じ条件で更新したものと推定します(619条1項)。",
    },
  ],
};
