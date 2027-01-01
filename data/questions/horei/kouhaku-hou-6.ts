import type { Question } from "@/types";

/** q766 公有地拡大推進法(公有地の拡大の推進に関する法律4条・5条・8条)。Issue #1408 */
export const kouhakuHou6: Question = {
  id: "q766",
  topicId: "q286",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「問題の続きも進めて」(2027-01-01。別のセッションに書かれ、このセッションに伝えられた指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q766 参照",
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
  law: "公有地の拡大の推進に関する法律4条・5条・8条",
  scenario:
    "公有地の拡大の推進に関する法律の届出と申出に関して判定せよ。",
  lesson: [
    "一定の土地を有償で譲り渡すには事前の届出が必要(4条1項)。一定の場合は届出がいらない(4条2項)。届出の後は一定期間、他の者に譲れない(8条)。",
  ],
  choices: [
    {
      segments: [
        "都市計画法29条の開発許可を受けた開発行為の開発区域に含まれる土地を有償で譲り渡そうとする場合、4条1項の届出は不要である。",
      ],
      correct: true,
      reasons: [
        { text: "開発許可を受けた区域の土地は届出の適用除外だから", correct: true },
        { text: "開発許可があっても届出は必要だから", correct: false },
        { text: "面積が大きければ届出が必要だから", correct: false },
      ],
      explanation:
        "開発許可を受けた区域内の土地は、届出がいりません。根拠: 4条2項4号",
    },
    {
      segments: [
        "買取りを希望する地方公共団体等がない旨の通知があった場合でも、届出をした者は、",
        "通知の日から3週間を経過するまで、土地を譲り渡すことができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "通知があった時から譲り渡せるから", correct: true },
        { text: "6週間は譲り渡せないから", correct: false },
        { text: "知事の許可がなければ譲れないから", correct: false },
      ],
      explanation:
        "希望者がない旨の通知があれば、その時から譲れます。根拠: 8条2号",
    },
    {
      segments: [
        "国土利用計画法27条の4第1項の届出をした土地の譲渡には、",
        "公拡法6条の買取りの協議の規定の適用について、公拡法の届出があったものとはみなされない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "公拡法の届出とみなされるから", correct: true },
        { text: "二つの法律は互いに無関係だから", correct: false },
        { text: "面積が大きい場合は適用がないから", correct: false },
      ],
      explanation:
        "国土法の事前届出は、公拡法6条などの適用では公拡法の届出とみなします。根拠: 4条3項",
    },
    {
      segments: [
        "4条1項の届出をする者は、",
        "土地の譲渡予定価額を届け出る必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "譲渡予定価額は届出事項だから", correct: true },
        { text: "価額は協議の後で決めるから", correct: false },
        { text: "面積だけを届け出れば足りるから", correct: false },
      ],
      explanation:
        "所在と面積、譲渡予定価額、相手方などを届け出ます。根拠: 4条1項",
    },
  ],
};
