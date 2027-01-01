import type { Question } from "@/types";

/** q699 犯罪収益移転防止法(取引時確認等)(犯罪収益移転防止法4条2項・5条・11条)。Issue #1302 */
export const hanshuuhou5: Question = {
  id: "q699",
  topicId: "q94",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q699 参照",
  },
  lawVersion: {
    revisionId: "419AC0000000022_20260101_507AC1000000065",
    verifiedAgainst: "2026-01-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2026-01-01)が基準日と一致しないため checked とする。",
  },
  category: "宅建業法",
  topic: "犯罪収益移転防止法(取引時確認等)",
  law: "犯罪収益移転防止法4条2項・5条・11条",
  scenario:
    "宅建業者Aの犯罪収益移転防止法上の措置に関して判定せよ。",
  lesson: [
    "顧客が取引時確認に応じないときは、応じるまで取引の義務の履行を拒める(5条)。",
    "使用人の教育訓練や社内規程の作成などは、努力義務(11条)。",
  ],
  choices: [
    {
      segments: [
        "顧客がAの取引時確認に応じないときは、Aは、応じるまでの間、特定取引等に係る義務の履行を拒むことができる。",
      ],
      correct: true,
      reasons: [
        { text: "法律が履行を拒む権利を認めているから", correct: true },
        { text: "確認に応じなくても履行を拒めないから", correct: false },
        { text: "直ちに契約を解除できるだけだから", correct: false },
      ],
      explanation:
        "確認に応じない間は、義務の履行を拒めます。根拠: 5条",
    },
    {
      segments: [
        "Aは、取引時確認をした事項に係る情報を最新の内容に保つための措置を講ずるものとされている。",
      ],
      correct: true,
      reasons: [
        { text: "法律が最新に保つ措置を求めているから", correct: true },
        { text: "確認した情報は一度取れば更新しないから", correct: false },
        { text: "更新は顧客の義務だけだから", correct: false },
      ],
      explanation:
        "確認した情報は、最新の内容に保ちます。根拠: 11条",
    },
    {
      segments: [
        "Aは、使用人に対する教育訓練を実施するように努めなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "教育訓練は努力義務とされているから", correct: true },
        { text: "教育訓練は義務ではなく任意の措置にも含まれないから", correct: false },
        { text: "大規模な業者だけの義務だから", correct: false },
      ],
      explanation:
        "使用人の教育訓練は、努力義務です。根拠: 11条1号",
    },
    {
      segments: [
        "Aは、取引時確認等の措置の実施に関する規程を、",
        "作成する必要はなく、作成するよう努める定めもない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "規程の作成は努力義務とされているから", correct: true },
        { text: "規程は弁護士だけが作るから", correct: false },
        { text: "規程は法律で禁じられているから", correct: false },
      ],
      explanation:
        "社内の規程も、作るよう努めます。根拠: 11条2号",
    },
  ],
};
