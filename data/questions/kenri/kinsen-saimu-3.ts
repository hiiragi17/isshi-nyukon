import type { Question } from "@/types";

/** q500 金銭債権の弁済と利息(民法402条〜405条)。Issue #1096 */
export const kinsenSaimu3: Question = {
  id: "q500",
  topicId: "q279",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q500 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "金銭債権の弁済と利息",
  law: "民法402条〜405条",
  scenario:
    "金銭債権の弁済と利息について、次の記述を判定せよ。",
  lesson: [
    "通貨。金銭債権の債務者は、特定の通貨の給付を目的とした場合を除き、各種の通貨で弁済できる(402条1項)。外国の通貨で額を指定したときは、履行地の為替相場で、日本の通貨で弁済できる(403条)。",
    "利率と組入れ。法定利率は年3パーセントで、法務省令の定めるところにより3年を一期として変動する(404条2項・3項)。利息が1年分以上延滞し、催告しても払われなければ、元本に組み入れられる(405条)。",
  ],
  choices: [
    {
      segments: [
        "外国の通貨で債権額を指定したときは、債務者は、履行地における為替相場により、日本の通貨で弁済をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "外貨で額を定めても、日本の通貨で弁済できるから", correct: true },
        { text: "外貨で定めた以上、外貨でしか弁済できないから", correct: false },
        { text: "換算は、契約した日の相場に限られるから", correct: false },
      ],
      explanation:
        "その通り(403条)。",
    },
    {
      segments: [
        "利息の支払が1年分以上延滞し、債権者が催告をしても債務者が利息を支払わないときは、債権者は、これを元本に組み入れることができる。",
      ],
      correct: true,
      reasons: [
        { text: "延滞した利息は、催告のうえ元本に組み入れられるから", correct: true },
        { text: "利息は、どんな場合も元本に組み入れられないから", correct: false },
        { text: "組み入れには、裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "その通り(405条)。",
    },
    {
      segments: [
        "債権の目的が金銭である場合、特定の種類の通貨の給付を目的としたときを除き、債務者は、その選択に従い、各種の通貨で弁済をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "どの通貨で払うかは、債務者が選べるから", correct: true },
        { text: "債権者が通貨を指定できるから", correct: false },
        { text: "必ず紙幣で払わなければならないから", correct: false },
      ],
      explanation:
        "その通り(402条1項)。",
    },
    {
      segments: [
        "法定利率は、法務省令で定めるところにより、",
        "5年を一期として、一期ごとに変動する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "一期は、3年だから", correct: true },
        { text: "法定利率は、固定されていて変わらないから", correct: false },
        { text: "法定利率は、毎月見直されるから", correct: false },
      ],
      explanation:
        "誤り。3年を一期とします(404条3項)。",
    },
  ],
};
