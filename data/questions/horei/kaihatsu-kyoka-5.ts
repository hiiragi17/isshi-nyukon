import type { Question } from "@/types";

/** q252 開発許可の変更・建蔽率などの制限・国の特例(○3つ) */
export const kaihatsuKyoka5: Question = {
  id: "q252",
  topicId: "q8",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #857)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認したらtrueにしていい」で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q252",
  },
  lawVersion: {
    revisionId: "343AC0000000100_20250604_507AC0000000051",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2025-06-04",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日と基準日が一致しないので checked。",
  },
  category: "法令上の制限",
  topic: "開発許可",
  law: "都市計画法35条の2・41条・42条",
  scenario: "都市計画法の開発許可に関する次の記述を判定せよ。",
  lesson: [
    "許可を受けた内容の変更は、原則として知事の許可。軽微な変更は、後で届け出る。",
    "用途地域の定められていない区域では、知事は許可の際に建蔽率や高さなどの制限を定めることができる。",
    "用途地域などがない開発区域の、公告後の予定外の建築について、国や都道府県等は、知事との協議の成立で許可があったものとみなされる。",
  ],
  choices: [
    {
      segments: [
        "開発許可を受けた者が、許可の申請書に記載した事項を変更しようとする場合は、",
        "原則として、都道府県知事の許可を受けなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "変更にも、原則として許可が必要だから",
          correct: true,
        },
        {
          text: "変更は、すべて届出で足りるから",
          correct: false,
        },
        {
          text: "変更をするには、開発許可を最初から取り直すしかないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。軽微な変更などを除き、変更の許可がいります(35条の2第1項)。",
    },
    {
      segments: [
        "開発許可を受けた者は、国土交通省令で定める軽微な変更をしたときは、",
        "遅滞なく、その旨を都道府県知事に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "軽微な変更は、許可は不要でも届出が必要だから",
          correct: true,
        },
        {
          text: "軽微な変更には、何の手続も要らないから",
          correct: false,
        },
        {
          text: "軽微な変更でも、事前に許可が必要だから",
          correct: false,
        },
      ],
      explanation:
        "その通り。軽い変更は、した後で届け出ます(35条の2第3項)。",
    },
    {
      segments: [
        "知事は、用途地域の定められていない区域の開発許可をする場合、必要があると認めるときは、",
        "開発区域内の土地について、建蔽率や建築物の高さなどの制限を定めることができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "用途地域がない区域では、許可の際に制限を定められるから",
          correct: true,
        },
        {
          text: "建蔽率や高さは、用途地域がある区域でしか定められないから",
          correct: false,
        },
        {
          text: "制限を定めることができるのは、市町村長だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り。許可のときに、制限をかけられます(41条1項)。",
    },
    {
      segments: [
        "国が、用途地域などが定められていない開発区域内で、工事完了の公告後に予定建築物以外の建築物を新築する場合は、",
        "知事との協議も許可も必要がない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "国は、知事との協議が成立することで許可があったとみなされるから",
          correct: true,
        },
        {
          text: "国は、民間と同じ許可申請をしなければならないから",
          correct: false,
        },
        {
          text: "国の行為には、予定外の建築の制限だけでなく届出も必要だから",
          correct: false,
        },
      ],
      explanation:
        "誤り。国も、知事との協議は必要です(42条2項)。",
    },
  ],
};
