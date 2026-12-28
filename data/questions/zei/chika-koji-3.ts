import type { Question } from "@/types";

/** q241 地価公示の目的と手続(目的・標準地の選定・勘案する事項・閲覧)(○3つ) */
export const chikaKoji3: Question = {
  id: "q241",
  topicId: "q30",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #842)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「#845の5問を true」で verified: true にした。人は原文を確認していない。記録は docs/verification/zei-verification.md の q241",
  },
  lawVersion: {
    revisionId: "344AC0000000049_20250601_504AC0000000068",
    verifiedAgainst: "2025-06-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日と基準日が一致しないので checked。",
  },
  category: "税・その他",
  topic: "地価公示",
  law: "地価公示法1条・3条・4条・7条",
  scenario:
    "地価公示法に関する次の記述を判定せよ。",
  lesson: [
    "目的は、取引価格の指標を与え、公共事業の適正な補償金の算定などに役立てて、適正な地価の形成に寄与すること(1条)。",
    "標準地は、土地鑑定委員会が、利用状況や環境が通常と認められる一団の土地を選ぶ(3条)。",
    "鑑定では、取引価格・地代等・造成費用の3つから推定した額を勘案する(4条)。",
    "市町村長は、送られた書面と図面を事務所で閲覧させる(7条)。",
  ],
  choices: [
    {
      segments: [
        "地価公示法は、標準地の正常な価格を公示することにより、",
        "適正な地価の形成に寄与することを目的としている。",
      ],
      correct: true,
      reasons: [
        {
          text: "法の目的に、適正な地価の形成への寄与が定められているから",
          correct: true,
        },
        {
          text: "目的は、固定資産税の課税標準を決めることだけだから",
          correct: false,
        },
        {
          text: "目的は、土地の取引を許可制にすることだから",
          correct: false,
        },
      ],
      explanation:
        "その通り。土地の値段の目安を示して、地価が適正に決まるようにします(地価公示法1条)。",
    },
    {
      segments: [
        "標準地は、土地の利用状況、環境等が",
        "通常と認められる一団の土地について選定する。",
      ],
      correct: true,
      reasons: [
        {
          text: "利用状況や環境が通常の土地を選ぶと定められているから",
          correct: true,
        },
        {
          text: "最も価格が高い土地を選ぶと定められているから",
          correct: false,
        },
        {
          text: "国や地方公共団体が持つ土地から選ぶと定められているから",
          correct: false,
        },
      ],
      explanation:
        "その通り。目安にするので、ふつうの土地を選びます(地価公示法3条)。",
    },
    {
      segments: [
        "不動産鑑定士は、標準地の鑑定評価を行うにあたっては、",
        "近傍類地の取引価格から算定される推定の価格だけを勘案すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "地代等から算定される推定の価格や、造成に要する推定の費用の額も勘案するから",
          correct: true,
        },
        {
          text: "取引価格は、勘案してはならないとされているから",
          correct: false,
        },
        {
          text: "固定資産税の評価額だけを勘案するとされているから",
          correct: false,
        },
      ],
      explanation:
        "誤り。取引価格のほか、地代等からの推定価格と造成費用も勘案します(地価公示法4条)。",
    },
    {
      segments: [
        "関係市町村の長は、送付を受けた書面と図面を、",
        "その市町村の事務所で一般の閲覧に供しなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "市町村の事務所で閲覧させることが義務づけられているから",
          correct: true,
        },
        {
          text: "閲覧させるかどうかは、市町村長の自由だから",
          correct: false,
        },
        {
          text: "閲覧の場所は、土地鑑定委員会の事務所だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り。身近な市町村の事務所で見られます(地価公示法7条2項)。",
    },
  ],
};
