import type { Question } from "@/types";

/** q600 手付金等の保全措置(未完成物件)(宅建業法41条)。Issue #1196 */
export const hachishuSeigen5: Question = {
  id: "q600",
  topicId: "q17",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q600 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "手付金等の保全措置(未完成物件)",
  law: "宅建業法41条",
  scenario:
    "宅建業者Aが自ら売主となり、宅建業者でないBと、工事完了前の建物を代金4,000万円で売る契約を締結した場合に関して、次の記述を判定せよ。",
  lesson: [
    "原則。未完成物件では、保全措置を講じた後でなければ手付金等を受け取れない。ただし受領額(既に受けた分を含む)が代金の5%以下で政令の額以下なら不要(41条1項)。",
    "講じないとき。業者が必要な保全措置を講じないときは、買主は手付金等を支払わないことができる(4項)。",
  ],
  choices: [
    {
      segments: [
        "Aが保全措置を講じずに手付金1,000万円を受領しようとする場合、Bに所有権移転の登記がされたときは、保全措置は不要である。",
      ],
      correct: true,
      reasons: [
        { text: "登記がされた場合は例外だから", correct: true },
        { text: "200万円以下なら常に不要だから", correct: false },
        { text: "業者が倒産しないなら不要だから", correct: false },
      ],
      explanation:
        "その通り(41条1項ただし書)。",
    },
    {
      segments: [
        "Aは、手付金として200万円を受け取った後、",
        "中間金100万円を、保全措置を講じずに受け取ることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "受領済みの額を加えて判断するから", correct: true },
        { text: "中間金は手付金等でないから", correct: false },
        { text: "1回ごとの額で判断するから", correct: false },
      ],
      explanation:
        "誤り。合計300万円は代金の5%(200万円)を超えるため、保全措置が必要です(41条1項)。",
    },
    {
      segments: [
        "保全措置として保険事業者との保証保険契約を締結する場合、",
        "保険期間は、保険契約の成立時から1年間であればよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "引渡しまでの期間が必要だから", correct: true },
        { text: "1年で足りるから", correct: false },
        { text: "2年以上でなければならないから", correct: false },
      ],
      explanation:
        "誤り。少なくとも引渡しまでの期間が必要です(41条3項2号)。",
    },
    {
      segments: [
        "Aが必要な保全措置を講じないときでも、",
        "Bは、手付金等の支払を拒むことができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "買主は支払わないことができるから", correct: true },
        { text: "支払は義務だから", correct: false },
        { text: "解除はできるが拒めないから", correct: false },
      ],
      explanation:
        "誤り。買主は支払わないことができます(41条4項)。",
    },
  ],
};
