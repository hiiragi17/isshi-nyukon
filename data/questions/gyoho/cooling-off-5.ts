import type { Question } from "@/types";

/** q634 クーリングオフ(宅建業法37条の2)。Issue #1302 */
export const coolingOff5: Question = {
  id: "q634",
  topicId: "q4",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q634 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "クーリングオフ",
  law: "宅建業法37条の2",
  scenario:
    "宅建業者Aが自ら売主となり、宅建業者でないBが事務所等でない喫茶店で買受けの申込みをした場合(撤回の方法を書面で告げられたものとする)に関して、次の記述を判定せよ。",
  lesson: [
    "期間。告げられた日から起算して8日を経過したとき、または引渡しを受けて代金全部を支払ったときは、撤回・解除ができない(37条の2第1項)。",
    "効果。撤回等は書面を発した時に効力が生じ、業者は損害賠償や違約金を請求できず、受領した金銭を速やかに返還する(37条の2第2項・3項)。",
  ],
  choices: [
    {
      segments: [
        "Bが撤回の書面を発した時に、撤回の効力が生じる。",
      ],
      correct: true,
      reasons: [
        { text: "発信した時に効力が生じるから", correct: true },
        { text: "到達した時に効力が生じるから", correct: false },
        { text: "Aの承諾の時に生じるから", correct: false },
      ],
      explanation:
        "撤回は、書面を出した時点で効力が出ます。根拠: 37条の2第2項",
    },
    {
      segments: [
        "Aは、撤回に伴う損害賠償又は違約金の支払を請求することができない。",
      ],
      correct: true,
      reasons: [
        { text: "撤回に伴う請求は禁じられているから", correct: true },
        { text: "実費の請求はできるから", correct: false },
        { text: "手付金は没収できるから", correct: false },
      ],
      explanation:
        "撤回されても、賠償や違約金は請求できません。根拠: 37条の2第1項",
    },
    {
      segments: [
        "Aは、撤回があったときは、受領した手付金を速やかにBに返還しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "受領した金銭は速やかに返すから", correct: true },
        { text: "手付は解約手付で返さないから", correct: false },
        { text: "8日以内なら返さなくてよいから", correct: false },
      ],
      explanation:
        "受け取ったお金は、速やかに返します。根拠: 37条の2第3項",
    },
    {
      segments: [
        "Aが「撤回の書面はAに到達した時に効力が生じる」との特約をした場合、",
        "その特約は、Bが同意していれば有効である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "買主に不利な特約は無効だから", correct: true },
        { text: "特約は自由だから", correct: false },
        { text: "書面があれば有効だから", correct: false },
      ],
      explanation:
        "法律より買主に不利な特約は、無効です。根拠: 37条の2第4項",
    },
  ],
};
