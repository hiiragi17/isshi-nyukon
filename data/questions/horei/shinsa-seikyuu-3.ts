import type { Question } from "@/types";

/** q439 開発審査会と建築審査会(都市計画法78条・建築基準法94条・95条)。Issue #848 */
export const shinsaSeikyuu3: Question = {
  id: "q439",
  topicId: "q289",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の5問(q435〜q439)を進めてください。これまでの流れ(確認して verified: true、レビューを通ったらマージ)の範囲です。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q439 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000201_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。建築基準法の版(revisionId)の施行日は基準日と一致する。都市計画法の版 343AC0000000100_20250604_507AC0000000051(2025-06-04施行)は、施行日が基準日と一致しないため checked とする。",
  },
  category: "法令上の制限",
  topic: "開発審査会と建築審査会",
  law: "都市計画法78条・建築基準法94条・95条",
  scenario:
    "開発審査会と建築審査会について、次の記述を判定せよ。",
  lesson: [
    "開発審査会の組織。委員は5人以上。委員は、自己や三親等以内の親族の利害に関係のある事件の裁決の議事に加われない(都市計画法78条)。",
    "建築の審査請求。指定確認検査機関の不作為については、建築審査会に代えてその機関にもできる。建築審査会の裁決に不服なら、国土交通大臣に再審査請求できる(建築基準法94条・95条)。",
  ],
  choices: [
    {
      segments: [
        "建築審査会の裁決に不服がある者は、国土交通大臣に対して再審査請求をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "建築審査会の裁決には、大臣への再審査請求ができるから", correct: true },
        { text: "建築審査会の裁決には、不服を申し立てられないから", correct: false },
        { text: "再審査請求の先は、開発審査会だから", correct: false },
      ],
      explanation:
        "その通り(建築基準法95条)。",
    },
    {
      segments: [
        "開発審査会は、",
        "委員3人以上をもって組織する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "開発審査会の委員は、5人以上だから", correct: true },
        { text: "委員の人数に、定めはないから", correct: false },
        { text: "委員は、10人以上と定められているから", correct: false },
      ],
      explanation:
        "誤り。5人以上です(都市計画法78条2項)。",
    },
    {
      segments: [
        "指定確認検査機関の不作為についての審査請求は、",
        "建築審査会にしなければならず、その指定確認検査機関に対してすることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "不作為は、その機関にも請求できるから", correct: true },
        { text: "指定確認検査機関の行為には、不服を申し立てられないから", correct: false },
        { text: "不作為の請求は、裁判所にだけできるから", correct: false },
      ],
      explanation:
        "誤り。機関に対してもできます(建築基準法94条1項)。",
    },
    {
      segments: [
        "開発審査会の委員は、三親等以内の親族の利害に関係のある事件についても、",
        "50条1項の審査請求の裁決の議事に加わることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "親族の利害に関係する事件には、加われないから", correct: true },
        { text: "除かれるのは、自己に関係する事件だけだから", correct: false },
        { text: "事件の利害は、議事への参加を妨げないから", correct: false },
      ],
      explanation:
        "誤り。加われません(都市計画法78条7項)。",
    },
  ],
};
