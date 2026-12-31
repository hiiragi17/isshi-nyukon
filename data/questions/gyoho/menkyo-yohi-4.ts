import type { Question } from "@/types";

/** q594 免許の要否(信託会社・業者とみなす場合)(宅建業法2条・77条・78条)。Issue #1196 */
export const menkyoYohi4: Question = {
  id: "q594",
  topicId: "q65",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q594 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "免許の要否(信託会社・業者とみなす場合)",
  law: "宅建業法2条・77条・78条",
  scenario:
    "宅建業の免許の要否に関して、次の記述を判定せよ。",
  lesson: [
    "宅建業。宅地や建物の売買・交換、又は売買・交換・貸借の代理や媒介を業として行うこと(2条2号)。自ら貸借することは含まれない。",
    "適用の除外。国と地方公共団体にはこの法律が適用されない(78条1項)。信託会社は免許の規定が適用されないが、届出が要る(77条)。",
  ],
  choices: [
    {
      segments: [
        "自ら所有するビルの部屋を、多数の借主に反復して賃貸する行為は、宅建業に当たらない。",
      ],
      correct: true,
      reasons: [
        { text: "自ら貸借は宅建業の定義に含まれないから", correct: true },
        { text: "反復すれば宅建業に当たるから", correct: false },
        { text: "多数の相手なら免許が必要だから", correct: false },
      ],
      explanation:
        "その通り(2条2号)。",
    },
    {
      segments: [
        "信託業法の免許を受けた信託会社(政令で定めるものを除く。)が宅建業を営もうとするときは、",
        "届出をせずに営むことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "国土交通大臣に届け出る必要があるから", correct: true },
        { text: "知事の免許が必要だから", correct: false },
        { text: "何の手続も要らないから", correct: false },
      ],
      explanation:
        "誤り。その旨を国土交通大臣に届け出ます(77条3項)。",
    },
    {
      segments: [
        "国や地方公共団体から依頼を受けて宅地の売買の代理をする者は、",
        "国や地方公共団体の代理であるから、免許を受ける必要がない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "代理をする者には適用があるから", correct: true },
        { text: "依頼者が公共団体なら不要だから", correct: false },
        { text: "営利でなければ不要だから", correct: false },
      ],
      explanation:
        "誤り。適用除外は国と地方公共団体自身です(78条1項)。代理を業とするには免許が必要です。",
    },
    {
      segments: [
        "他人の所有する建物を借り受けて、その建物を転貸することを業とする場合は、",
        "貸借の媒介に当たるため、免許が必要である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "自ら当事者となる転貸は宅建業に当たらないから", correct: true },
        { text: "転貸は媒介だから", correct: false },
        { text: "反復継続すれば必要だから", correct: false },
      ],
      explanation:
        "誤り。自ら当事者として貸すことは、媒介でも代理でもありません(2条2号)。",
    },
  ],
};
