import type { Question } from "@/types";

/** q249 35条の区域と建物の事項(○1つ) */
export const juuyouJikou8: Question = {
  id: "q249",
  topicId: "q12",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #853)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「5問を true にする」で verified: true にした。人は原文を確認していない。記録は docs/verification/gyoho-verification.md の q249",
  },
  lawVersion: {
    revisionId: "332M50004000012_20260401_507M60000802002",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "宅建業法",
  topic: "重要事項説明(35条)",
  law: "宅建業法35条1項14号、施行規則16条の4の3",
  scenario:
    "宅地建物取引業者が媒介を行う場合の重要事項の説明に関する次の記述を判定せよ(説明の相手方は宅地建物取引業者でないものとする)。",
  lesson: [
    "造成宅地防災区域・土砂災害警戒区域・津波災害警戒区域内にあることは、売買でも貸借でも説明する。",
    "住宅性能評価を受けた新築住宅である旨は、建物の売買・交換で説明する(貸借は不要)。",
    "台所・浴室・便所などの設備の整備の状況は、建物の貸借で説明する。",
  ],
  choices: [
    {
      segments: [
        "宅地の貸借の媒介において、",
        "その宅地が土砂災害警戒区域内にあるときは、その旨を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "土砂災害警戒区域内にある旨は、貸借でも説明事項だから",
          correct: true,
        },
        {
          text: "土砂災害警戒区域の説明は、売買のときだけだから",
          correct: false,
        },
        {
          text: "区域の指定は公示されているので、説明しなくてよいから",
          correct: false,
        },
      ],
      explanation:
        "その通り。宅地の貸借でも説明します(施行規則16条の4の3第2号)。",
    },
    {
      segments: [
        "津波災害警戒区域内にある旨は、",
        "建物の売買の媒介では説明事項であるが、建物の貸借の媒介では説明事項ではない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "津波災害警戒区域内にある旨は、貸借でも説明事項だから",
          correct: true,
        },
        {
          text: "津波災害警戒区域内にある旨は、売買でも説明事項ではないから",
          correct: false,
        },
        {
          text: "津波災害警戒区域の説明は、宅地に限られるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。貸借でも説明します(施行規則16条の4の3第3号)。",
    },
    {
      segments: [
        "建物の売買の媒介において、その建物が住宅性能評価を受けた新築住宅であっても、",
        "その旨は説明事項とされていない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "建物の売買では、性能評価を受けた新築住宅である旨が説明事項だから",
          correct: true,
        },
        {
          text: "性能評価を受けた旨は、宅地の売買の説明事項だから",
          correct: false,
        },
        {
          text: "性能評価書があれば、説明をすべて省略できるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。建物の売買では説明します。不要なのは貸借です(施行規則16条の4の3第6号)。",
    },
    {
      segments: [
        "建物の売買の媒介においては、",
        "台所、浴室、便所その他の当該建物の設備の整備の状況を説明しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "この事項は、建物の貸借の説明事項だから",
          correct: true,
        },
        {
          text: "この事項は、宅地の売買の説明事項だから",
          correct: false,
        },
        {
          text: "設備の状況は、どの取引でも説明事項ではないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。台所や浴室の状況は、建物の貸借の事項です(施行規則16条の4の3第7号)。",
    },
  ],
};
