import type { Question } from "@/types";

/** q560 取消権の期間と法定追認(民法120条・124条・125条・126条)。Issue #1196 */
export const torikeshiTsuinin4: Question = {
  id: "q560",
  topicId: "q327",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q560 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "取消権の期間と法定追認",
  law: "民法120条・124条・125条・126条",
  scenario:
    "取り消すことができる行為に関して、次の記述を判定せよ。",
  lesson: [
    "期間。取消権は、追認をすることができる時から5年、又は行為の時から20年で消滅する(126条)。",
    "追認。追認できる時以後に履行や担保の供与などがあると追認とみなす。異議をとどめたときは別(125条)。制限行為能力者(成年被後見人を除く)が法定代理人などの同意を得て追認するときは、原因の状況の消滅を待たなくてよい(124条2項)。",
  ],
  choices: [
    {
      segments: [
        "取消権は、追認をすることができる時から5年間行使しないときは、時効によって消滅する。",
      ],
      correct: true,
      reasons: [
        { text: "追認できる時から5年だから", correct: true },
        { text: "行為の時から5年だから", correct: false },
        { text: "取消権は、時効で消滅しないから", correct: false },
      ],
      explanation:
        "その通り(126条)。",
    },
    {
      segments: [
        "追認をすることができる時以後に、取消権者が異議をとどめずに担保を供与したときは、追認をしたものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "担保の供与は、法定追認の事由だから", correct: true },
        { text: "担保の供与は、取消しの意思表示だから", correct: false },
        { text: "追認は、書面でしなければならないから", correct: false },
      ],
      explanation:
        "その通り(125条4号)。",
    },
    {
      segments: [
        "成年被後見人でない制限行為能力者は、法定代理人の同意を得れば、行為能力の制限がなくなる前でも、追認をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "同意を得た追認は、状況の消滅を待たなくてよいから", correct: true },
        { text: "追認は、必ず行為能力者になった後だから", correct: false },
        { text: "追認できるのは、法定代理人だけだから", correct: false },
      ],
      explanation:
        "その通り(124条2項2号)。",
    },
    {
      segments: [
        "行為能力の制限によって取り消すことができる行為は、",
        "制限行為能力者本人は、取り消すことができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "制限行為能力者本人も、取消権者だから", correct: true },
        { text: "取り消せるのは、相手方だけだから", correct: false },
        { text: "取消しには、裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "誤り。制限行為能力者本人も取り消せます(120条1項)。",
    },
  ],
};
