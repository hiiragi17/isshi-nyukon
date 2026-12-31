import type { Question } from "@/types";

/** q620 申込みの撤回と懸賞広告(民法523条・525条・529条)。Issue #1196 */
export const keiyakuSeiritsu5: Question = {
  id: "q620",
  topicId: "q201",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q620 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "申込みの撤回と懸賞広告",
  law: "民法523条・525条・529条",
  scenario:
    "契約の成立に関して、次の記述を判定せよ。",
  lesson: [
    "期間の定め。承諾期間を定めた申込みは、撤回の権利を留保しない限り撤回できない(523条1項)。定めない場合も、相当な期間の経過前は撤回できない(525条1項)。",
    "対話と懸賞広告。対話者への期間の定めのない申込みは、対話が続く間はいつでも撤回できる(525条2項)。広告を知らずに行為をしても報酬は払う(529条)。",
  ],
  choices: [
    {
      segments: [
        "AがBに承諾の期間を定めないで申込みをし、撤回をする権利を留保していた場合、Aは、相当な期間が過ぎる前でも、申込みを撤回することができる。",
      ],
      correct: true,
      reasons: [
        { text: "留保があれば撤回できるから", correct: true },
        { text: "留保があっても撤回できないから", correct: false },
        { text: "承諾があるまではいつでも撤回できるから", correct: false },
      ],
      explanation:
        "その通り(525条1項ただし書)。",
    },
    {
      segments: [
        "AがBに対し対話中に承諾の期間を定めないで申込みをした場合において、対話の終了後も効力を失わない旨を表示していないのに対話中に承諾がなかったときは、",
        "その申込みは、対話の終了後も相当な期間は効力を有する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "対話中に承諾がなければ効力を失うから", correct: true },
        { text: "期間内は効力が残るから", correct: false },
        { text: "撤回しないと消えないから", correct: false },
      ],
      explanation:
        "誤り。表示がなければ、申込みは効力を失います(525条3項)。",
    },
    {
      segments: [
        "一定の行為をした者に報酬を与える旨の懸賞広告がされた場合、",
        "広告を知らずにその行為をした者には、報酬を与える義務はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "広告を知らなくても報酬を与える義務があるから", correct: true },
        { text: "広告の認識が必要だから", correct: false },
        { text: "承諾が必要だから", correct: false },
      ],
      explanation:
        "誤り。知っていたかにかかわらず義務を負います(529条)。",
    },
    {
      segments: [
        "承諾の期間を定めてした申込みに対して、申込者がその期間内に承諾の通知を受けなかったときは、",
        "その申込みは、なお効力を失わない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "期間内に承諾がないと効力を失うから", correct: true },
        { text: "撤回がなければ有効だから", correct: false },
        { text: "相当期間は有効だから", correct: false },
      ],
      explanation:
        "誤り。その申込みは効力を失います(523条2項)。",
    },
  ],
};
