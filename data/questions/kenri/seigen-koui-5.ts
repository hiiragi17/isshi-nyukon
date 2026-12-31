import type { Question } from "@/types";

/** q570 成年年齢と保佐(同意が必要な行為・類型の切替え)(民法4条・13条・19条)。Issue #1196 */
export const seigenKoui5: Question = {
  id: "q570",
  topicId: "q39",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q570 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "成年年齢と保佐(同意が必要な行為・類型の切替え)",
  law: "民法4条・13条・19条",
  scenario:
    "制限行為能力者の制度に関して、次の記述を判定せよ。",
  lesson: [
    "成年と保佐。18歳で成年となる(4条)。被保佐人は、不動産など重要な財産に関する権利の得喪や、新築・改築・増築・大修繕などをするには保佐人の同意が要る(13条1項)。",
    "類型の切替え。後見開始の審判をするとき、本人が被保佐人や被補助人であれば、家庭裁判所は保佐開始や補助開始の審判を取り消す(19条1項)。",
  ],
  choices: [
    {
      segments: [
        "被保佐人が不動産の売却をするには、その保佐人の同意を得なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "不動産に関する権利の得喪は、同意が必要だから", correct: true },
        { text: "保佐人の同意はいらないから", correct: false },
        { text: "家庭裁判所の許可が必ず必要だから", correct: false },
      ],
      explanation:
        "その通り(13条1項3号)。",
    },
    {
      segments: [
        "被保佐人が建物の大修繕をする場合は、",
        "保佐人の同意を得る必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "大修繕は、同意が必要な行為だから", correct: true },
        { text: "日常生活の行為だから", correct: false },
        { text: "保存行為だから", correct: false },
      ],
      explanation:
        "誤り。新築・改築・増築・大修繕には同意が必要です(13条1項8号)。",
    },
    {
      segments: [
        "未成年者は、年齢20歳をもって成年となるから、",
        "19歳の者がした契約は、未成年者の契約として取り消すことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "成年は18歳だから", correct: true },
        { text: "成年は19歳だから", correct: false },
        { text: "婚姻した者だけが成年だから", correct: false },
      ],
      explanation:
        "誤り。18歳で成年となります(4条)。",
    },
    {
      segments: [
        "被保佐人について後見開始の審判をする場合、家庭裁判所は、",
        "保佐開始の審判を取り消さず、両方の審判を併存させる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "保佐開始の審判は取り消すから", correct: true },
        { text: "両方を併存させるのが原則だから", correct: false },
        { text: "本人が選べるから", correct: false },
      ],
      explanation:
        "誤り。保佐開始の審判を取り消します(19条1項)。",
    },
  ],
};
