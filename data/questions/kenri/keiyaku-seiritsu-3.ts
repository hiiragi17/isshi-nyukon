import type { Question } from "@/types";

/** q466 契約の成立(申込みの効力と懸賞広告)(民法523条・525条・529条)。Issue #1096 */
export const keiyakuSeiritsu3: Question = {
  id: "q466",
  topicId: "q201",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「今日（12/30、日本時間の24時まで）は、q455〜q459（PR #1114）のあとも、返事を待たずに5問ずつ続けて進めてください。各回とも原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージします。子イシューは #1096 の下に作ってください。24時を過ぎたら新しい5問は始めないでください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q466 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "契約の成立(申込みの効力と懸賞広告)",
  law: "民法523条・525条・529条",
  scenario:
    "申込みと懸賞広告について、次の記述を判定せよ。",
  lesson: [
    "承諾期間のある申込み。原則として撤回できない。ただし、撤回する権利を留保したときは別(523条1項)。期間内に承諾の通知を受けなければ、申込みは効力を失う(同条2項)。",
    "対話と懸賞広告。期間を定めない対話者への申込みは、対話中に承諾の通知を受けなければ効力を失う。ただし、対話終了後も失効しないと表示したときは別(525条3項)。懸賞広告者は、行為をした者が広告を知らなくても、報酬を与える義務を負う(529条)。",
  ],
  choices: [
    {
      segments: [
        "承諾の期間を定めてした申込みであっても、申込者が撤回をする権利を留保したときは、撤回することができる。",
      ],
      correct: true,
      reasons: [
        { text: "撤回の権利を留保していれば、撤回できるから", correct: true },
        { text: "期間を定めた申込みは、どんな場合も撤回できないから", correct: false },
        { text: "申込みは、いつでも理由なく撤回できるから", correct: false },
      ],
      explanation:
        "その通り(523条1項ただし書)。",
    },
    {
      segments: [
        "承諾の期間を定めてした申込みは、申込者がその期間内に承諾の通知を受けなかったときは、その効力を失う。",
      ],
      correct: true,
      reasons: [
        { text: "期間内に承諾の通知がなければ、申込みは効力を失うから", correct: true },
        { text: "申込みは、撤回しない限りいつまでも有効だから", correct: false },
        { text: "期間内に返事がなければ、承諾したとみなされるから", correct: false },
      ],
      explanation:
        "その通り(523条2項)。",
    },
    {
      segments: [
        "対話者に対して承諾の期間を定めないでした申込みは、申込者が対話の終了後も効力を失わない旨を表示していない限り、対話が継続している間に承諾の通知を受けなかったときは、その効力を失う。",
      ],
      correct: true,
      reasons: [
        { text: "対話中に承諾がなければ、原則として効力を失うから", correct: true },
        { text: "対話者への申込みは、相当な期間は必ず有効だから", correct: false },
        { text: "対話が終わっても、撤回するまで有効だから", correct: false },
      ],
      explanation:
        "その通り(525条3項)。",
    },
    {
      segments: [
        "ある行為をした者に一定の報酬を与える旨を広告した者は、その行為をした者が",
        "広告を知らずにその行為をしたときは、報酬を与える義務を負わない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "行為をした者が広告を知らなくても、報酬の義務を負うから", correct: true },
        { text: "懸賞広告では、報酬を払う義務は生じないから", correct: false },
        { text: "報酬の義務は、書面で約束した相手にだけ生じるから", correct: false },
      ],
      explanation:
        "誤り。義務を負います(529条)。",
    },
  ],
};
