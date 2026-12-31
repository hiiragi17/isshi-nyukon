import type { Question } from "@/types";

/** q605 監督処分(指示・業務停止・取消しと聴聞)(宅建業法65条・66条・69条)。Issue #1196 */
export const kantokuShobun5: Question = {
  id: "q605",
  topicId: "q34",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q605 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "監督処分(指示・業務停止・取消しと聴聞)",
  law: "宅建業法65条・66条・69条",
  scenario:
    "宅建業者に対する監督処分に関して、次の記述を判定せよ。",
  lesson: [
    "指示と業務停止。業務停止は1年以内の期間を定める(65条2項)。知事は、区域内で業務を行う他の免許の業者にも指示や業務停止ができる(65条3項・4項)。",
    "取消しと聴聞。免許の取消しは免許権者がする(66条)。65条の処分をするときは聴聞が必要(69条1項)。",
  ],
  choices: [
    {
      segments: [
        "甲県知事は、乙県知事の免許を受けた宅建業者が甲県内の業務で取引の関係者に損害を与えたときは、その業者に指示をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "区域内の業務については指示できるから", correct: true },
        { text: "免許権者以外は処分できないから", correct: false },
        { text: "業務停止しかできないから", correct: false },
      ],
      explanation:
        "その通り(65条3項)。",
    },
    {
      segments: [
        "甲県知事は、乙県知事の免許を受けた宅建業者が甲県内の業務で不正をしたときは、",
        "その業者の免許を取り消すことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "取消しは免許権者がするから", correct: true },
        { text: "区域内の知事は取り消せるから", correct: false },
        { text: "大臣の同意があれば取り消せるから", correct: false },
      ],
      explanation:
        "誤り。66条の取消しは、その業者に免許を与えた者がします。",
    },
    {
      segments: [
        "宅建業者に業務停止を命ずる場合の期間は、",
        "必要に応じて、2年とすることもできる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "1年以内だから", correct: true },
        { text: "2年以内だから", correct: false },
        { text: "期間の定めがないから", correct: false },
      ],
      explanation:
        "誤り。業務停止は1年以内の期間を定めます(65条2項)。",
    },
    {
      segments: [
        "宅建業者に指示処分をしようとするときは、",
        "行政手続法の定めにより、弁明の機会の付与で足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "聴聞が必要だから", correct: true },
        { text: "弁明で足りるから", correct: false },
        { text: "意見の聴取は不要だから", correct: false },
      ],
      explanation:
        "誤り。65条の処分は、区分にかかわらず聴聞を行います(69条1項)。",
    },
  ],
};
