import type { Question } from "@/types";

/** q672 容積率(建築基準法52条)。Issue #1302 */
export const yousekiRitsu4: Question = {
  id: "q672",
  topicId: "q10",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q672 参照",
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
    "建築基準法の容積率の制限に関して判定せよ。",
  lesson: [
    "容積率は、用途地域ごとに都市計画で定めた数値以下(52条1項)。前面道路の幅員が12m未満なら、幅員に一定の数値を掛けた値以下にもする(52条2項)。",
    "掛ける数値は、低層住居専用地域などが10分の4、住居系は原則10分の4、その他の地域は原則10分の6(52条2項)。",
  ],
  choices: [
    {
      segments: [
        "商業地域内の建築物の容積率は、当該地域に関する都市計画において定められた数値以下でなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "容積率は都市計画で定めた数値が限度だから", correct: true },
        { text: "商業地域には容積率の制限がないから", correct: false },
        { text: "建築基準法が一律に数値を定めるから", correct: false },
      ],
      explanation:
        "商業地域の容積率も、都市計画で定めた数値が限度です。根拠: 52条1項3号",
    },
    {
      segments: [
        "第一種低層住居専用地域内の建築物で、前面道路の幅員が12m未満の場合、幅員のメートル数に乗じる数値は10分の4である。",
      ],
      correct: true,
      reasons: [
        { text: "低層住居専用地域の数値は10分の4だから", correct: true },
        { text: "10分の6だから", correct: false },
        { text: "10分の8だから", correct: false },
      ],
      explanation:
        "低層住居専用地域では、道路幅に10分の4を掛けます。根拠: 52条2項1号",
    },
    {
      segments: [
        "第一種住居地域内の建築物について、特定行政庁の指定区域を除き、前面道路の幅員に乗じる数値は、",
        "10分の6である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "住居系の地域の数値は原則10分の4だから", correct: true },
        { text: "10分の8だから", correct: false },
        { text: "数値を掛ける制限はないから", correct: false },
      ],
      explanation:
        "第一種住居地域では、原則10分の4を掛けます。根拠: 52条2項2号",
    },
    {
      segments: [
        "商業地域内の建築物について、特定行政庁の指定区域を除き、前面道路の幅員に乗じる数値は10分の6である。",
      ],
      correct: true,
      reasons: [
        { text: "その他の建築物の数値は原則10分の6だから", correct: true },
        { text: "10分の4だから", correct: false },
        { text: "10分の8だから", correct: false },
      ],
      explanation:
        "商業地域などでは、原則10分の6を掛けます。根拠: 52条2項3号",
    },
  ],
};
