import type { Question } from "@/types";

/** q469 相続の承認と放棄(承認・放棄の効果)(民法920条・922条・923条・939条)。Issue #1096 */
export const souzokuShounin3: Question = {
  id: "q469",
  topicId: "q213",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「今日（12/30、日本時間の24時まで）は、q455〜q459（PR #1114）のあとも、返事を待たずに5問ずつ続けて進めてください。各回とも原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージします。子イシューは #1096 の下に作ってください。24時を過ぎたら新しい5問は始めないでください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q469 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "相続の承認と放棄(承認・放棄の効果)",
  law: "民法920条・922条・923条・939条",
  scenario:
    "相続の承認と放棄の効果について、次の記述を判定せよ。",
  lesson: [
    "承認。単純承認をすると、無限に被相続人の権利義務を承継する(920条)。限定承認は、相続で得た財産の限度でのみ債務と遺贈を弁済する留保を付けた承認(922条)。",
    "手続と放棄。相続人が数人いれば、限定承認は全員が共同でしなければならない(923条)。放棄をした者は、その相続では初めから相続人でなかったものとみなす(939条)。",
  ],
  choices: [
    {
      segments: [
        "相続人は、単純承認をしたときは、無限に被相続人の権利義務を承継する。",
      ],
      correct: true,
      reasons: [
        { text: "単純承認をすると、無限に権利義務を承継するから", correct: true },
        { text: "単純承認でも、得た財産の限度でしか責任を負わないから", correct: false },
        { text: "承継するのは、権利だけで義務は含まないから", correct: false },
      ],
      explanation:
        "その通り(920条)。",
    },
    {
      segments: [
        "相続人が数人あるときでも、限定承認は、",
        "各相続人が単独ですることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "限定承認は、共同相続人全員が共同でしかできないから", correct: true },
        { text: "限定承認は、相続人が数人いるとできないから", correct: false },
        { text: "限定承認は、相続分の多い者が代表でするから", correct: false },
      ],
      explanation:
        "誤り。全員が共同でします(923条)。",
    },
    {
      segments: [
        "限定承認をした相続人は、被相続人の債務を、",
        "自己の固有の財産をもっても全部弁済しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相続で得た財産の限度でのみ弁済すればよいから", correct: true },
        { text: "限定承認をすると、債務を一切弁済しなくてよいから", correct: false },
        { text: "債務の半分だけを弁済すればよいから", correct: false },
      ],
      explanation:
        "誤り。相続財産の限度です(922条)。",
    },
    {
      segments: [
        "相続の放棄をした者は、その相続に関しては、",
        "放棄をした時から相続人でなかったものとみなされる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "放棄すると、初めから相続人でなかったことになるから", correct: true },
        { text: "放棄しても、相続人の地位はなくならないから", correct: false },
        { text: "放棄の効果は、債権者の同意があって生じるから", correct: false },
      ],
      explanation:
        "誤り。初めからです(939条)。",
    },
  ],
};
