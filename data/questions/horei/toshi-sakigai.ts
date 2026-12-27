import type { Question } from "@/types";

/** q288 予定区域・事業地での許可と、土地建物等の先買い(○3つ) */
export const toshiSakigai: Question = {
  id: "q288",
  topicId: "q288",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #900)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「Trueにして」(別セッション経由)で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q288",
  },
  lawVersion: {
    revisionId: "343AC0000000100_20250604_507AC0000000051",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2025-06-04",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日と基準日が一致しないので checked。",
  },
  category: "法令上の制限",
  topic: "都市計画事業の制限と先買い",
  law: "都市計画法52条の2・52条の3・65条・67条",
  scenario: "都市計画法の、事業に向けた制限について、次の記述を判定せよ。",
  lesson: [
    "市街地開発事業等予定区域内で、形質の変更や建築などをするには、知事等の許可が必要。",
    "都市計画事業の事業地内で、事業の妨げになるおそれのある形質の変更や建築などをするにも、知事等の許可が必要。",
    "事業地内の土地建物等を有償で譲り渡すときは、公告から10日を経過した後は、施行者に届け出る。",
    "施行者が30日以内に買い取る旨を通知すると、届出の予定対価で売買が成立したとみなされる。",
  ],
  choices: [
    {
      segments: [
        "市街地開発事業等予定区域内で建築物の建築をしようとする者は、",
        "原則として、都道府県知事等の許可を受けなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "予定区域内の建築などには、許可が必要だから",
          correct: true,
        },
        {
          text: "予定区域内の建築は、届出だけでよいから",
          correct: false,
        },
        {
          text: "予定区域内では、制限が何もないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(52条の2第1項)。",
    },
    {
      segments: [
        "都市計画事業の事業地内で、事業の施行の障害となるおそれがある土地の形質の変更をする場合は、",
        "施行者への届出をすれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "事業地内のその行為には、知事等の許可が必要だから",
          correct: true,
        },
        {
          text: "事業地内の行為は、施行者への届出で足りるから",
          correct: false,
        },
        {
          text: "事業地内の行為は、自由にできるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。許可が必要です(65条1項)。",
    },
    {
      segments: [
        "事業地内の土地建物等の有償譲渡の届出があった後、30日以内に施行者が買い取る旨を通知すると、",
        "届出の予定対価の額で売買が成立したものとみなされる。",
      ],
      correct: true,
      reasons: [
        {
          text: "通知をすると、届出の予定対価で売買が成立したとみなされるから",
          correct: true,
        },
        {
          text: "通知のあと、価格を改めて裁判所が決めるから",
          correct: false,
        },
        {
          text: "通知は、申込みの誘いにすぎないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(67条2項)。",
    },
    {
      segments: [
        "事業地内の土地建物等の有償譲渡を施行者に届け出た者は、届出後30日以内(施行者が買い取らない旨を通知したときは、その時まで)は、",
        "その土地建物等を譲り渡してはならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "施行者の買取りの機会を守るため、その間は譲り渡せないから",
          correct: true,
        },
        {
          text: "届出をすれば、すぐに自由に譲り渡せるから",
          correct: false,
        },
        {
          text: "譲り渡しの制限は、1年間続くから",
          correct: false,
        },
      ],
      explanation:
        "その通り(67条3項)。",
    },
  ],
};
