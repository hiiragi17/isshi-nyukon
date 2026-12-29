import type { Question } from "@/types";

/** q368 根抵当権の変更・弁済・元本の確定請求(民法398条の4・398条の7・398条の19)。Issue #848 */
export const neteitouken2: Question = {
  id: "q368",
  topicId: "q211",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「Trueにしてレビュー問題なければマージして次」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q368 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "根抵当権の変更・弁済・元本の確定請求",
  law: "民法398条の4・398条の7・398条の19",
  scenario:
    "Aのために根抵当権が設定されていて、元本はまだ確定していない。",
  lesson: [
    "確定前の動き。債権の範囲や債務者は変更でき、後順位の抵当権者などの承諾は要らない(398条の4)。確定前に債務者に代わって弁済した者は、根抵当権を行使できない(398条の7第1項)。",
    "確定請求。確定期日の定めがなければ、設定者は設定から3年で請求でき、請求から2週間で確定する。根抵当権者はいつでも請求でき、請求の時に確定する(398条の19)。",
  ],
  choices: [
    {
      segments: [
        "元本の確定前は、根抵当権の担保すべき債権の範囲を変更することができ、その変更には、後順位の抵当権者の承諾を得る必要はない。",
      ],
      correct: true,
      reasons: [
        { text: "確定前の範囲の変更に、第三者の承諾は要らないから", correct: true },
        { text: "範囲の変更には、後順位の抵当権者全員の承諾が要るから", correct: false },
        { text: "債権の範囲は、設定の後は一切変更できないから", correct: false },
      ],
      explanation:
        "その通り。後順位者の承諾はいりません(民法398条の4第1項・2項)。",
    },
    {
      segments: [
        "元本の確定期日の定めがない場合、根抵当権設定者は、設定の時から3年を経過したときは元本の確定を請求することができ、元本は、請求の時から2週間を経過することによって確定する。",
      ],
      correct: true,
      reasons: [
        { text: "設定者は3年経過後に請求でき、2週間で確定するから", correct: true },
        { text: "設定者は、いつでも請求でき、直ちに確定するから", correct: false },
        { text: "設定者からは、元本の確定を請求できないから", correct: false },
      ],
      explanation:
        "その通り。3年と2週間がポイントです(民法398条の19第1項)。",
    },
    {
      segments: [
        "元本の確定期日の定めがない場合において、根抵当権者が元本の確定を請求したときは、",
        "元本は、請求の時から2週間を経過することによって確定する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "根抵当権者の請求では、請求の時に確定するから", correct: true },
        { text: "根抵当権者の請求では、1か月後に確定するから", correct: false },
        { text: "根抵当権者は、設定者の承諾がないと請求できないから", correct: false },
      ],
      explanation:
        "誤り。根抵当権者の請求なら、その時に確定します(民法398条の19第2項)。",
    },
    {
      segments: [
        "元本の確定前に債務者に代わって弁済をした者は、その債権について根抵当権を行使することができない。",
      ],
      correct: true,
      reasons: [
        { text: "確定前の代位弁済者は、根抵当権を行使できないから", correct: true },
        { text: "弁済した者には、根抵当権が当然に移るから", correct: false },
        { text: "弁済した者は、設定者の承諾がなくても同じ順位を得るから", correct: false },
      ],
      explanation:
        "その通り。確定前は根抵当権がついてきません(民法398条の7第1項)。",
    },
  ],
};
