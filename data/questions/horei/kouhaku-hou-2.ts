import type { Question } from "@/types";

/** q396 公有地拡大推進法(公有地の拡大の推進に関する法律4条・6条・9条)。Issue #848 */
export const kouhakuHou2: Question = {
  id: "q396",
  topicId: "q286",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」(別セッション経由)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q396 参照",
  },
  lawVersion: {
    revisionId: "347AC0000000066_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "法令上の制限",
  topic: "公有地拡大推進法",
  law: "公有地の拡大の推進に関する法律4条・6条・9条",
  scenario:
    "公有地の拡大の推進に関する法律について、次の記述を判定せよ。",
  lesson: [
    "届出。都市計画施設の区域内の土地などを有償で譲り渡すときは、町村では町村長を経由して知事へ、市では市長へ、事前に届け出る(4条1項)。国や地方公共団体等に譲り渡すときなどは届出がいらない(同条2項)。",
    "協議と管理。知事や市長は、届出等の日から3週間以内に、買取りの協議をする団体を定めて通知する(6条1項・2項)。買い取った団体は、法律の目的に従って土地を適切に管理する(9条2項)。",
  ],
  choices: [
    {
      segments: [
        "市の区域内にある都市計画施設の区域内の土地を有償で譲り渡そうとする者は、原則として、その市の長に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "市の区域内の土地の届出先は、市長だから", correct: true },
        { text: "市の区域内の土地の届出先は、国土交通大臣だから", correct: false },
        { text: "届出は、契約の後に登記所へするから", correct: false },
      ],
      explanation:
        "その通り。市の区域内なら市長に届け出ます(4条1項)。",
    },
    {
      segments: [
        "土地の有償譲渡の届出があった場合、買取りの協議を行う団体がある旨の通知は、届出のあった日から起算して3週間以内に行われる。",
      ],
      correct: true,
      reasons: [
        { text: "通知の期限は、届出の日から3週間以内だから", correct: true },
        { text: "通知の期限は、届出の日から6か月以内だから", correct: false },
        { text: "通知の期限は、定められていないから", correct: false },
      ],
      explanation:
        "その通り。3週間以内です(6条2項)。",
    },
    {
      segments: [
        "買取りの協議の手続により土地を買い取った地方公共団体等は、その土地をこの法律の目的に従って適切に管理しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "買い取った団体には、適切に管理する義務があるから", correct: true },
        { text: "買い取った土地は、自由に処分してよいから", correct: false },
        { text: "管理の義務は、元の所有者が負うから", correct: false },
      ],
      explanation:
        "その通り。適切な管理の義務があります(9条2項)。",
    },
    {
      segments: [
        "都市計画施設の区域内の土地を地方公共団体に有償で譲り渡す場合でも、",
        "公有地の拡大の推進に関する法律4条1項の届出をしなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "地方公共団体への譲渡は、届出がいらないから", correct: true },
        { text: "地方公共団体への譲渡は、知事の許可が必要だから", correct: false },
        { text: "地方公共団体は、土地を買い取ることができないから", correct: false },
      ],
      explanation:
        "誤り。届出は不要です(4条2項1号)。",
    },
  ],
};
