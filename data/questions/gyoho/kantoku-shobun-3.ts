import type { Question } from "@/types";

/** q409 監督処分(指示・業務停止・免許取消し)(宅建業法65条・66条・69条)。Issue #848 */
export const kantokuShobun3: Question = {
  id: "q409",
  topicId: "q34",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「tureにして」(true にする指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q409 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "監督処分(指示・業務停止・免許取消し)",
  law: "宅建業法65条・66条・69条",
  scenario:
    "宅地建物取引業者に対する監督処分に関する次の記述を、宅地建物取引業法に基づいて判定せよ。",
  lesson: [
    "処分の重さ。指示処分、業務停止処分(1年以内)、免許取消しの順(65条・66条)。免許取消しが必要になる事由には、免許を受けて1年以内に事業を開始しないことなどがある(66条1項6号)。",
    "手続。指示処分・業務停止処分などをしようとするときは、聴聞を行う(69条)。",
  ],
  choices: [
    {
      segments: [
        "国土交通大臣又は都道府県知事は、宅建業者に指示処分をしようとするときは、聴聞を行わなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "指示処分でも、聴聞が必要だから", correct: true },
        { text: "聴聞が必要なのは、免許取消しだけだから", correct: false },
        { text: "指示は軽い処分なので、弁明の機会で足りるから", correct: false },
      ],
      explanation:
        "その通り(69条1項)。",
    },
    {
      segments: [
        "業務の停止を命ずる場合、その期間は1年以内で定めなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "停止の期間は1年以内と定められているから", correct: true },
        { text: "停止の期間に上限はないから", correct: false },
        { text: "停止の期間は、2年以内だから", correct: false },
      ],
      explanation:
        "その通り(65条2項)。",
    },
    {
      segments: [
        "免許権者は、宅建業者が免許を受けてから1年以内に事業を開始しないときは、その免許を取り消さなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "1年以内の不開始は、必要的取消しの事由だから", correct: true },
        { text: "取り消すかどうかは、免許権者の裁量だから", correct: false },
        { text: "指示処分をした後でなければ取り消せないから", correct: false },
      ],
      explanation:
        "その通り(66条1項6号)。",
    },
    {
      segments: [
        "宅建業者が指示処分に従わない場合でも、",
        "免許権者は、業務停止処分をすることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "指示に従わないことは、業務停止の事由だから", correct: true },
        { text: "指示に従わなくても、処分は指示だけだから", correct: false },
        { text: "停止できるのは、業務地の知事だけだから", correct: false },
      ],
      explanation:
        "誤り。指示に従わないときは業務停止を命じられます(65条2項3号)。",
    },
  ],
};
