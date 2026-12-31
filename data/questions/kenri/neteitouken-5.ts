import type { Question } from "@/types";

/** q589 根抵当権の合併・分割と一部譲渡(民法398条の9・398条の10・398条の13・398条の14)。Issue #1196 */
export const neteitouken5: Question = {
  id: "q589",
  topicId: "q211",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q589 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "根抵当権の合併・分割と一部譲渡",
  law: "民法398条の9・398条の10・398条の13・398条の14",
  scenario:
    "元本の確定前の根抵当権に関して、次の記述を判定せよ。",
  lesson: [
    "合併。根抵当権者が合併すると、合併の時の債権に加え、存続会社などが後で取得する債権も担保する。設定者は元本の確定を請求できる(398条の9第1項・3項)。",
    "一部譲渡と共有。根抵当権設定者の承諾を得て一部譲渡ができる(398条の13)。根抵当権の共有者は、原則としてその債権額の割合で弁済を受ける(398条の14第1項)。",
  ],
  choices: [
    {
      segments: [
        "元本の確定前に根抵当権者について合併があったときは、根抵当権は、合併の時に存する債権のほか、合併後存続する法人が合併後に取得する債権を担保する。",
      ],
      correct: true,
      reasons: [
        { text: "合併後の債権も担保されるから", correct: true },
        { text: "合併で当然に元本が確定するから", correct: false },
        { text: "合併前の債権だけを担保するから", correct: false },
      ],
      explanation:
        "その通り(398条の9第1項)。",
    },
    {
      segments: [
        "根抵当権の共有者は、元本の確定前に別段の定めをしていないときは、",
        "それぞれ等しい割合で弁済を受ける。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "債権額の割合で弁済を受けるから", correct: true },
        { text: "持分の割合で弁済を受けるから", correct: false },
        { text: "先に請求した者が優先するから", correct: false },
      ],
      explanation:
        "誤り。それぞれの債権額の割合に応じて弁済を受けます(398条の14第1項)。",
    },
    {
      segments: [
        "元本の確定前に根抵当権者について合併があったとき、根抵当権設定者は、",
        "合併を知った日から2週間を経過しても、いつでも元本の確定を請求することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "請求できる期間に制限があるから", correct: true },
        { text: "1年以内ならいつでもできるから", correct: false },
        { text: "請求はできないから", correct: false },
      ],
      explanation:
        "誤り。合併を知った日から2週間を経過すると請求できません(398条の9第5項)。",
    },
    {
      segments: [
        "元本の確定前に、根抵当権者は、根抵当権設定者の承諾を得なくても、",
        "根抵当権の一部譲渡をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "一部譲渡には設定者の承諾が必要だから", correct: true },
        { text: "自由に譲渡できるから", correct: false },
        { text: "一部譲渡は認められないから", correct: false },
      ],
      explanation:
        "誤り。一部譲渡には根抵当権設定者の承諾が必要です(398条の13)。",
    },
  ],
};
