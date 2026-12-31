import type { Question } from "@/types";

/** q632 8種制限(他人物売買・担保特約・割賦)(宅建業法33条の2・40条・42条)。Issue #1302 */
export const hachishuSonota5: Question = {
  id: "q632",
  topicId: "q36",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q632 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "8種制限(他人物売買・担保特約・割賦)",
  law: "宅建業法33条の2・40条・42条",
  scenario:
    "宅地建物取引業者Aが自ら売主となり、宅建業者でない買主Bと宅地の売買をする場合に関して、次の記述を判定せよ。",
  lesson: [
    "担保特約。契約不適合の通知期間は、引渡しから2年以上とする特約を除き、民法566条より買主に不利な特約をしてはならない。反する特約は無効(40条)。",
    "割賦販売。賦払金の支払がないときは、30日以上の相当の期間を定めて書面で催告した後でなければ、解除などができない。反する特約は無効(42条)。",
  ],
  choices: [
    {
      segments: [
        "通知期間を引渡しの日から2年とする特約は、有効である。",
      ],
      correct: true,
      reasons: [
        { text: "引渡しから2年以上とする特約は認められるから", correct: true },
        { text: "期間の特約はすべて無効だから", correct: false },
        { text: "3年以上でなければ無効だから", correct: false },
      ],
      explanation:
        "2年以上なら、民法より不利でも認められます。根拠: 40条1項",
    },
    {
      segments: [
        "通知期間を引渡しの日から6か月とする特約は、",
        "Bが書面で承諾していれば、有効である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "買主に不利な特約は承諾があっても無効だから", correct: true },
        { text: "書面なら有効だから", correct: false },
        { text: "重要事項説明をすれば有効だから", correct: false },
      ],
      explanation:
        "買主が承諾しても、不利な特約は無効です。根拠: 40条",
    },
    {
      segments: [
        "賦払金の支払がないとき、",
        "Aは、30日以上の期間を定めて書面で催告しなくても、直ちに契約を解除することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "30日以上の催告が必要だから", correct: true },
        { text: "催告は口頭で足りるから", correct: false },
        { text: "1回の滞納なら解除できるから", correct: false },
      ],
      explanation:
        "割賦販売では、書面の催告が先です。根拠: 42条1項",
    },
    {
      segments: [
        "割賦販売の催告期間を20日とする特約は、",
        "Bが合意していれば有効である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "42条に反する特約は無効だから", correct: true },
        { text: "合意があれば有効だから", correct: false },
        { text: "20日なら認められるから", correct: false },
      ],
      explanation:
        "30日未満にする特約は、無効です。根拠: 42条2項",
    },
  ],
};
