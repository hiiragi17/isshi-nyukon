import type { Question } from "@/types";

/** q716 容積率(建築基準法52条)。Issue #1302 */
export const yousekiRitsu5: Question = {
  id: "q716",
  topicId: "q10",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q716 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000201_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "法令上の制限",
  topic: "容積率",
  law: "建築基準法52条",
  scenario:
    "容積率に関して判定せよ。",
  lesson: [
    "前面道路が12m未満なら、道路の幅員×法定の数値でも制限される(52条2項)。道路が2つ以上なら、幅員の最大のもので計算する。",
    "共同住宅の共用の廊下・階段は、延べ面積に入れない(52条6項)。",
  ],
  choices: [
    {
      segments: [
        "共同住宅の共用の廊下又は階段の用に供する部分の床面積は、容積率の算定の基礎となる延べ面積に算入しない。",
      ],
      correct: true,
      reasons: [
        { text: "共用の廊下・階段は不算入だから", correct: true },
        { text: "すべての床面積は算入するから", correct: false },
        { text: "3分の1までしか除けないから", correct: false },
      ],
      explanation:
        "共用の廊下や階段は、延べ面積に入れません。根拠: 52条6項2号",
    },
    {
      segments: [
        "前面道路が2つ以上ある敷地では、前面道路の幅員による容積率の制限は、",
        "幅員が最も小さいものを基準にする。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "幅員が最大の道路を基準にするから", correct: true },
        { text: "幅員の平均を使うから", correct: false },
        { text: "道路ごとに按分するから", correct: false },
      ],
      explanation:
        "前面道路が複数あれば、最も広い道路の幅員を使います。根拠: 52条2項",
    },
    {
      segments: [
        "前面道路の幅員が",
        "12メートル以上である場合も、幅員に法定の数値を乗じた値が容積率の限度になる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "この制限は12m未満の場合に限るから", correct: true },
        { text: "すべての道路幅で適用されるから", correct: false },
        { text: "6m未満の場合だけ適用されるから", correct: false },
      ],
      explanation:
        "幅員による制限は、12m未満の場合です。根拠: 52条2項",
    },
    {
      segments: [
        "建築物の敷地が容積率の限度の異なる2つの地域にわたる場合は、",
        "敷地の過半が属する地域の限度を、敷地全体に適用する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "面積の割合で按分するから", correct: true },
        { text: "厳しい方の限度を適用するから", correct: false },
        { text: "緩い方の限度を適用するから", correct: false },
      ],
      explanation:
        "各地域の限度に面積の割合を掛けた合計が限度です。根拠: 52条7項",
    },
  ],
};
