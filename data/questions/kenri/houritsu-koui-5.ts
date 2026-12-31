import type { Question } from "@/types";

/** q660 法律行為の効力(民法3条の2・90条・107条)。Issue #1302 */
export const houritsuKoui5: Question = {
  id: "q660",
  topicId: "q205",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q660 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "法律行為の効力",
  law: "民法3条の2・90条・107条",
  scenario:
    "法律行為の効力に関して、次の記述を判定せよ。",
  lesson: [
    "意思能力と公序良俗。意思表示の時に意思能力がなかった行為や、公序良俗に反する行為は無効(3条の2・90条)。",
    "代理権の濫用。代理人が自己や第三者の利益を図り、相手方が目的を知り又は知り得たときは、無権代理とみなす(107条)。",
  ],
  choices: [
    {
      segments: [
        "意思表示をした時に意思能力がなかった者の法律行為は、その者が成年被後見人でなくても無効である。",
      ],
      correct: true,
      reasons: [
        { text: "意思能力がなければ無効だから", correct: true },
        { text: "後見開始の審判がなければ有効だから", correct: false },
        { text: "取り消すまで有効だから", correct: false },
      ],
      explanation:
        "意思能力がなければ、審判の有無に関係なく無効です。根拠: 3条の2",
    },
    {
      segments: [
        "賭博で負けた金を支払う約束は、当事者が自由な意思で合意したものであれば、",
        "公序良俗に反しても、有効である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "公序良俗に反する行為は無効だから", correct: true },
        { text: "合意があれば何でも有効だから", correct: false },
        { text: "賭博の約束は取り消せるだけだから", correct: false },
      ],
      explanation:
        "公の秩序に反する約束は、合意があっても無効です。根拠: 90条",
    },
    {
      segments: [
        "代理人が自己の利益を図る目的で代理権の範囲内の行為をし、相手方がその目的を知らず、知ることもできなかった場合、",
        "その行為は、代理権を有しない者がした行為とみなされる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "相手方が善意無過失なら有効な代理行為になるから", correct: true },
        { text: "代理人の目的が不当なら常に無権代理だから", correct: false },
        { text: "濫用行為はすべて無効だから", correct: false },
      ],
      explanation:
        "相手が知らず知り得なければ、本人に効力が生じます。根拠: 107条",
    },
    {
      segments: [
        "未成年者が、意思能力のない状態でした契約は、",
        "意思能力がなくても、取消権の行使があるまでは有効である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "意思能力がなければ当初から無効だから", correct: true },
        { text: "未成年者の行為は取消しまで有効と決まっているから", correct: false },
        { text: "意思能力の有無は問わないから", correct: false },
      ],
      explanation:
        "意思能力を欠く行為は、取消しを待たず無効です。根拠: 3条の2",
    },
  ],
};
