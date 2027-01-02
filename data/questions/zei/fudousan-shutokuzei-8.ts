import type { Question } from "@/types";

/** q845 不動産取得税(地方税法73条の2・73条の7)。Issue #1516 */
export const fudousanShutokuzei8: Question = {
  id: "q845",
  topicId: "q27",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q845 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000226_20260401_508AC0000000002",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "不動産取得税",
  law: "地方税法73条の2・73条の7",
  scenario:
    "不動産取得税に関して判定せよ。",
  lesson: [
    "新築家屋は最初の使用か譲渡の日に取得とみなし、6月たっても無ければその日の所有者に課税する(業者などが分譲する新築住宅は1年とする特例がある)。相続・合併・共有物分割(持分超過分を除く)などは非課税(73条の2・73条の7)。",
  ],
  choices: [
    {
      segments: [
        "家屋が新築された場合には、原則として、最初の使用又は譲渡が行われた日に家屋の取得があったものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "最初の使用か譲渡の日が取得の日とされるから", correct: true },
        { text: "建物が完成した日が常に取得の日だから", correct: false },
        { text: "登記をした日が常に取得の日だから", correct: false },
      ],
      explanation:
        "新築の家屋は、最初に使うか譲渡した日に取得とみなします。根拠: 73条の2第2項",
    },
    {
      segments: [
        "自分で使うために新築した事務所用の家屋が、新築の日から6月を経過しても使用も譲渡もされない場合は、6月を経過した日に取得があったとみなし、所有者に課税する。",
      ],
      correct: true,
      reasons: [
        { text: "6月を経過した日の所有者に課税するから", correct: true },
        { text: "使うまで何年でも課税されないから", correct: false },
        { text: "新築の日にさかのぼって課税するから", correct: false },
      ],
      explanation:
        "6月たっても使用も譲渡もなければ、その日の所有者に課税します。根拠: 73条の2第2項ただし書",
    },
    {
      segments: [
        "共有物の分割による不動産の取得については、",
        "分割前の持分の割合を超える部分の取得を含め、すべて課税することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "持分を超える部分の取得は非課税にならないから", correct: true },
        { text: "共有物の分割は常に全部課税されるから", correct: false },
        { text: "非課税になるのは相続人どうしの分割だけだから", correct: false },
      ],
      explanation:
        "非課税は元の持分までで、超える部分には課税されます。根拠: 73条の7第2号の3",
    },
    {
      segments: [
        "法人が新たに法人を設立するために現物出資を行う場合における不動産の取得は、政令で定める場合に当たるときは、不動産取得税を課することができない。",
      ],
      correct: true,
      reasons: [
        { text: "政令で定める設立の現物出資は非課税だから", correct: true },
        { text: "現物出資はすべて課税されるから", correct: false },
        { text: "非課税になるのは個人の現物出資だけだから", correct: false },
      ],
      explanation:
        "法人設立の現物出資は、政令の場合に当たれば非課税です。根拠: 73条の7第2号の2",
    },
  ],
};
