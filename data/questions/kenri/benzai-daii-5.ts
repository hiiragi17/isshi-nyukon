import type { Question } from "@/types";

/** q759 弁済による代位(民法499条・501条・504条)。Issue #1408 */
export const benzaiDaii5: Question = {
  id: "q759",
  topicId: "q292",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「問題の続きも進めて」(2027-01-01。別のセッションに書かれ、このセッションに伝えられた指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q759 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "弁済による代位",
  law: "民法499条・501条・504条",
  scenario:
    "弁済による代位に関して判定せよ。",
  lesson: [
    "代位した者は、求償できる範囲で債権者の権利を行使できる(501条)。保証人や物上保証人、第三取得者の間の順序と割合は501条3項。",
  ],
  choices: [
    {
      segments: [
        "正当な利益を有する者がいるのに、債権者が故意又は過失で担保を減少させたときは、合理的な理由がある場合を除き、その者は、償還を受けられなくなる限度で責任を免れる。",
      ],
      correct: true,
      reasons: [
        { text: "債権者の担保の減少は代位権者の責任を軽くするから", correct: true },
        { text: "担保の増減は代位と関係がないから", correct: false },
        { text: "常に全部の責任を免れるから", correct: false },
      ],
      explanation:
        "償還を受けられなくなる限度で、責任を免れます。根拠: 504条",
    },
    {
      segments: [
        "保証人と物上保証人との間では、その数に応じて、債権者に代位する。",
      ],
      correct: true,
      reasons: [
        { text: "保証人と物上保証人の間は頭数で分けるから", correct: true },
        { text: "不動産の価格だけで分けるから", correct: false },
        { text: "先に弁済した者が全部を代位するから", correct: false },
      ],
      explanation:
        "保証人と物上保証人の間は、頭数が基準です。根拠: 501条3項4号",
    },
    {
      segments: [
        "物上保証人から担保の目的となっている財産を譲り受けた者は、物上保証人とみなして、代位の規定を適用する。",
      ],
      correct: true,
      reasons: [
        { text: "物上保証人からの譲受人は物上保証人と扱うから", correct: true },
        { text: "第三取得者と同じ扱いになるから", correct: false },
        { text: "代位の規定の対象から外れるから", correct: false },
      ],
      explanation:
        "物上保証人からの譲受人は、物上保証人とみなします。根拠: 501条3項5号",
    },
    {
      segments: [
        "物上保証人が数人いて保証人もいる場合、保証人の負担部分を除いた残額について、",
        "物上保証人は、人数に応じて均等に代位する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "残額は各財産の価格に応じて分けるから", correct: true },
        { text: "残額はすべて保証人が負担するから", correct: false },
        { text: "先に登記した者から順に代位するから", correct: false },
      ],
      explanation:
        "残額は、各財産の価格に応じて代位します。根拠: 501条3項4号ただし書",
    },
  ],
};
