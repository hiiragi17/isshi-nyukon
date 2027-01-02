import type { Question } from "@/types";

/** q794 広告規制(宅建業法32条・33条・34条)。Issue #1408 */
export const koukokuKisei8: Question = {
  id: "q794",
  topicId: "q6",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q794 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "広告規制",
  law: "宅建業法32条・33条・34条",
  scenario:
    "宅地建物取引業者の広告に関する規制について判定せよ。",
  lesson: [
    "著しく事実に相違する表示や、実際より著しく優良・有利と誤認させる表示は禁止(32条)。未完成の物件は、許可や建築確認などの後でなければ広告できない(33条)。広告のときは取引態様を明示する(34条1項)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者は、宅地又は建物の売買に関する広告をするときは、取引態様の別を明示しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "広告には取引態様の明示義務があるから", correct: true },
        { text: "注文を受けたときに示せば足りるから", correct: false },
        { text: "自ら売主のときは不要だから", correct: false },
      ],
      explanation:
        "広告のときに、売主・代理・媒介の別を示します。根拠: 34条1項",
    },
    {
      segments: [
        "宅地建物取引業者は、取引態様の別を明示した広告を見た者から注文を受けた場合、",
        "改めて取引態様の別を明らかにする必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "注文を受けたときも遅滞なく明らかにする義務があるから", correct: true },
        { text: "注文者が業者なら必ず不要だから", correct: false },
        { text: "明らかにするのは契約締結の後でよいから", correct: false },
      ],
      explanation:
        "広告で示していても、注文を受けたら改めて取引態様を明らかにします。根拠: 34条2項",
    },
    {
      segments: [
        "建築確認を受ける前の建物については、建築確認を申請中である旨を表示しても、その建物の売買の広告をしてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "広告は建築確認の後でなければできないから", correct: true },
        { text: "申請中と表示すれば広告できるから", correct: false },
        { text: "売買でなく媒介なら広告できるから", correct: false },
      ],
      explanation:
        "建築確認の前は、申請中と書いても広告できません。根拠: 33条",
    },
    {
      segments: [
        "現在の環境や交通の利便について、実際のものよりも著しく優良であると人を誤認させる表示をしてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "環境や交通は誇大広告禁止の対象だから", correct: true },
        { text: "禁止は代金の表示に限られるから", correct: false },
        { text: "損害が出た場合に限って禁止されるから", correct: false },
      ],
      explanation:
        "環境や交通の利便も、誇大広告の禁止の対象です。根拠: 32条",
    },
  ],
};
