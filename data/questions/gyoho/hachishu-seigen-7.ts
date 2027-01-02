import type { Question } from "@/types";

/** q795 8種制限(手付・保全措置)(宅建業法41条の2)。Issue #1408 */
export const hachishuSeigen7: Question = {
  id: "q795",
  topicId: "q17",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q795 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "8種制限(手付・保全措置)",
  law: "宅建業法41条の2",
  scenario:
    "宅地建物取引業者が自ら売主となる完成物件の売買(買主は宅地建物取引業者でない)における手付金等の保全措置に関して判定せよ。",
  lesson: [
    "完成物件では、手付金等(既に受け取った額を含む)が代金の10分の1以下で、政令で定める額以下なら保全措置は不要。買主への所有権移転の登記がされたときや、買主が所有権の登記をしたときも不要(41条の2第1項)。方法は、保証、保険、指定保管機関への寄託と質権設定。",
  ],
  choices: [
    {
      segments: [
        "完成物件では、指定保管機関との手付金等寄託契約と、買主との質権設定契約を締結する方法で保全措置を講じることもできる。",
      ],
      correct: true,
      reasons: [
        { text: "完成物件では指定保管機関を使う方法が認められるから", correct: true },
        { text: "この方法は未完成物件に限られるから", correct: false },
        { text: "銀行の保証以外は認められないから", correct: false },
      ],
      explanation:
        "完成物件は、指定保管機関への寄託と質権設定でも保全できます。根拠: 41条の2第1項",
    },
    {
      segments: [
        "手付金等寄託契約で保管される期間は、少なくとも指定保管機関が手付金等を受領した時から物件の引渡しまでの期間でなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "保管は引渡しまで続く必要があるから", correct: true },
        { text: "契約締結から1年間でよいから", correct: false },
        { text: "所有権移転の予定日の前日まででよいから", correct: false },
      ],
      explanation:
        "保管の期間は、受け取ってから引渡しまで必要です。根拠: 41条の2第2項2号",
    },
    {
      segments: [
        "買主への所有権移転の登記がされたときは、保全措置を講じないで手付金等を受領することができる。",
      ],
      correct: true,
      reasons: [
        { text: "登記がされれば保全措置は不要だから", correct: true },
        { text: "引渡しが済むまで必ず必要だから", correct: false },
        { text: "代金の10分の1以下の場合に限るから", correct: false },
      ],
      explanation:
        "買主への移転登記がされれば、保全措置は要りません。根拠: 41条の2第1項ただし書",
    },
    {
      segments: [
        "宅地建物取引業者が必要な保全措置を講じない場合であっても、",
        "買主は、約定した手付金等の支払を拒むことはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "保全措置がなければ手付金等を支払わないことができるから", correct: true },
        { text: "拒むには裁判所の許可が必要だから", correct: false },
        { text: "契約を解除しなければ拒めないから", correct: false },
      ],
      explanation:
        "保全措置がなければ、買主は手付金等を支払わなくてかまいません。根拠: 41条の2第5項",
    },
  ],
};
