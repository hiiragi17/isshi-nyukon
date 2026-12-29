import type { Question } from "@/types";

/** q398 都市計画事業の制限と先買い(都市計画法52条の2・52条の3・65条・67条)。Issue #848 */
export const toshiSakigai2: Question = {
  id: "q398",
  topicId: "q288",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」(別セッション経由)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q398 参照",
  },
  lawVersion: {
    revisionId: "343AC0000000100_20250604_507AC0000000051",
    verifiedAgainst: "2025-06-04",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 を asof=2026-04-01 で取得した版で照合した(基準日時点の内容)。",
  },
  category: "法令上の制限",
  topic: "都市計画事業の制限と先買い",
  law: "都市計画法52条の2・52条の3・65条・67条",
  scenario:
    "都市計画法の、事業に向けた制限について、次の記述を判定せよ。",
  lesson: [
    "建築などの制限。市街地開発事業等予定区域内の建築などは知事等の許可が必要。非常災害の応急措置などは不要(52条の2第1項)。事業地内で許可を与えるとき、知事等は先に施行者の意見を聴く(65条2項)。",
    "先買い。予定区域では施行予定者、事業地では施行者に、有償譲渡の届出をする(公告の翌日から10日を経過した後)。30日以内に買い取る旨の通知があると、予定対価で売買が成立したとみなされる(52条の3・67条)。",
  ],
  choices: [
    {
      segments: [
        "都市計画事業の事業地内で建築物の建築の許可を与えようとするとき、都道府県知事等は、あらかじめ、施行者の意見を聴かなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "事業地内の許可の前には、施行者の意見を聴くから", correct: true },
        { text: "許可の前には、裁判所の許可が必要だから", correct: false },
        { text: "施行者の意見は、許可の後に聴けば足りるから", correct: false },
      ],
      explanation:
        "その通り(65条2項)。",
    },
    {
      segments: [
        "市街地開発事業等予定区域内でも、",
        "非常災害のため必要な応急措置として行う建築には、知事等の許可が必要である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "非常災害の応急措置には、許可がいらないから", correct: true },
        { text: "予定区域内の建築は、すべて禁止されているから", correct: false },
        { text: "予定区域内の建築は、施行予定者の許可が必要だから", correct: false },
      ],
      explanation:
        "誤り。許可は不要です(52条の2第1項2号)。",
    },
    {
      segments: [
        "事業地内の土地建物等を有償で譲り渡そうとする者は、公告の日の翌日から10日を経過した後は、",
        "都道府県知事に届け出なければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "届出の相手は、施行者だから", correct: true },
        { text: "届出の相手は、市町村長だから", correct: false },
        { text: "届出は必要なく、自由に譲り渡せるから", correct: false },
      ],
      explanation:
        "誤り。施行者に届け出ます(67条1項)。",
    },
    {
      segments: [
        "予定区域内の土地建物等の有償譲渡の届出の後30日以内に、施行予定者が買い取る旨を通知しても、",
        "改めて合意しなければ、売買は成立しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "通知により、予定対価で売買が成立したとみなされるから", correct: true },
        { text: "通知の後、価格は知事が決め直すから", correct: false },
        { text: "通知は、協議の申入れにすぎないから", correct: false },
      ],
      explanation:
        "誤り。売買が成立したとみなされます(52条の3第3項)。",
    },
  ],
};
