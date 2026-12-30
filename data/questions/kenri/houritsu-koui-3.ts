import type { Question } from "@/types";

/** q467 法律行為(慣習・無効な行為の追認・取消しの効果)(民法92条・119条・121条・121条の2)。Issue #1096 */
export const houritsuKoui3: Question = {
  id: "q467",
  topicId: "q205",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「今日（12/30、日本時間の24時まで）は、q455〜q459（PR #1114）のあとも、返事を待たずに5問ずつ続けて進めてください。各回とも原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージします。子イシューは #1096 の下に作ってください。24時を過ぎたら新しい5問は始めないでください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q467 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "法律行為(慣習・無効な行為の追認・取消しの効果)",
  law: "民法92条・119条・121条・121条の2",
  scenario:
    "法律行為の効力について、次の記述を判定せよ。",
  lesson: [
    "慣習と追認。任意規定と異なる慣習があり、当事者がその慣習による意思を持つと認められるときは、慣習に従う(92条)。無効な行為は追認しても効力は生じない。ただし、無効と知って追認すれば、新たな行為をしたものとみなす(119条)。",
    "取消しと返還。取り消された行為は、初めから無効とみなす(121条)。無効な無償行為で給付を受けた者が、当時、無効(後で取り消された行為は、取り消せること)を知らなかったときは、現に利益を受ける限度で返還する(121条の2第2項)。",
  ],
  choices: [
    {
      segments: [
        "当事者が、行為が無効であることを知って追認をしたときは、新たな行為をしたものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "無効と知って追認すれば、新たな行為とみなされるから", correct: true },
        { text: "追認すれば、元の行為が初めから有効になるから", correct: false },
        { text: "無効な行為は、知って追認しても何の意味もないから", correct: false },
      ],
      explanation:
        "その通り(119条ただし書)。",
    },
    {
      segments: [
        "法令中の公の秩序に関しない規定と異なる慣習がある場合、当事者がその慣習による意思を有していると認められるときでも、",
        "法令の規定が慣習に優先する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "任意規定と違う慣習による意思が認められれば、慣習に従うから", correct: true },
        { text: "慣習は、法律行為に一切影響しないから", correct: false },
        { text: "慣習に従うには、書面の合意が必要だから", correct: false },
      ],
      explanation:
        "誤り。慣習に従います(92条)。",
    },
    {
      segments: [
        "取り消された行為は、",
        "取り消した時から将来に向かって無効となる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "取り消された行為は、初めから無効とみなすから", correct: true },
        { text: "取り消しても、行為はそのまま有効だから", correct: false },
        { text: "取り消すと、裁判が確定した時から無効になるから", correct: false },
      ],
      explanation:
        "誤り。初めから無効です(121条)。",
    },
    {
      segments: [
        "無効な無償行為に基づいて給付を受けた者は、給付を受けた当時その行為が無効であることを知らなかったとしても、",
        "受けた給付の全部を返還しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "知らずに受けた無償の給付は、現に利益を受ける限度で返すから", correct: true },
        { text: "無償でもらった物は、一切返さなくてよいから", correct: false },
        { text: "利息を付けて全部返すことになるから", correct: false },
      ],
      explanation:
        "誤り。現存利益の限度です(121条の2第2項)。",
    },
  ],
};
