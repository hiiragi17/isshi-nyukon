import type { Question } from "@/types";

/** q690 報酬額の制限(宅建業法46条・47条2号)。Issue #1302 */
export const hoshu4: Question = {
  id: "q690",
  topicId: "q5",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q690 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "報酬額の制限",
  law: "宅建業法46条・47条2号",
  scenario:
    "宅地建物取引業者の報酬に関して判定せよ。",
  lesson: [
    "代理や媒介の報酬の額は国土交通大臣が定め、超えて受け取れない(46条1項・2項)。額は事務所ごとに掲示する(46条4項)。",
    "不当に高額の報酬を「要求する」こと自体も禁止(47条2号)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者は、国土交通大臣の定める額を超えて、媒介の報酬を受けてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "大臣の定めた額が受け取れる上限だから", correct: true },
        { text: "当事者が合意すれば超えて受け取れるから", correct: false },
        { text: "上限は免許権者の都道府県知事が定めるから", correct: false },
      ],
      explanation:
        "報酬は大臣が定めた額が上限です。根拠: 46条1項・2項",
    },
    {
      segments: [
        "宅地建物取引業者は、報酬の額を、",
        "相手方から請求があったときに提示すれば、事務所に掲示する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "事務所ごとに公衆の見やすい場所に掲示する義務があるから", correct: true },
        { text: "主たる事務所だけに掲示すれば足りるから", correct: false },
        { text: "契約書面に書けば掲示は不要だから", correct: false },
      ],
      explanation:
        "報酬の額は、事務所ごとに見やすい場所へ掲示します。根拠: 46条4項",
    },
    {
      segments: [
        "不当に高額の報酬を要求しても、",
        "実際に受け取らなければ、宅地建物取引業法に違反しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "要求する行為そのものが禁止されているから", correct: true },
        { text: "受け取った場合だけが禁止されるから", correct: false },
        { text: "依頼者が断れば違反にならないから", correct: false },
      ],
      explanation:
        "不当に高額の報酬は、要求するだけで違反です。根拠: 47条2号",
    },
    {
      segments: [
        "報酬の額は、国土交通大臣ではなく、",
        "事務所の所在地を管轄する都道府県知事が定める。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "報酬の額を定めるのは国土交通大臣だから", correct: true },
        { text: "公正取引委員会が定めるから", correct: false },
        { text: "業者団体が定めるから", correct: false },
      ],
      explanation:
        "報酬の額は国土交通大臣が定め、告示します。根拠: 46条1項・3項",
    },
  ],
};
