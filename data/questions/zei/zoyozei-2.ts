import type { Question } from "@/types";

/** q406 贈与税(相続税法21条の6・21条の9・21条の13、租税特別措置法70条の2の4)。Issue #848 */
export const zoyozei2: Question = {
  id: "q406",
  topicId: "q77",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「tureにして」(true にする指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q406 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000073_20260401_506AC0000000008",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は相続税法の版。租税特別措置法の版は 332AC0000000026_20260401_508AC0000000012。",
  },
  category: "税・その他",
  topic: "贈与税",
  law: "相続税法21条の6・21条の9・21条の13、租税特別措置法70条の2の4",
  scenario:
    "個人が贈与を受けた場合の贈与税に関する次の記述を判定せよ。",
  lesson: [
    "暦年課税。基礎控除は年110万円(措置法の特例)。婚姻期間20年以上の配偶者からの居住用不動産等の贈与には、最高2,000万円の配偶者控除がある(相続税法21条の6)。",
    "相続時精算課税。選択の届出書は撤回できない(21条の9第6項)。特別控除を超える部分は、一律20%の税率(21条の13)。",
  ],
  choices: [
    {
      segments: [
        "暦年課税の場合、贈与税の基礎控除の額は、特例により、1年につき110万円である。",
      ],
      correct: true,
      reasons: [
        { text: "措置法の特例で、110万円を控除するから", correct: true },
        { text: "基礎控除の特例はなく、60万円だから", correct: false },
        { text: "基礎控除は、贈与者1人ごとに110万円だから", correct: false },
      ],
      explanation:
        "その通り(租税特別措置法70条の2の4)。",
    },
    {
      segments: [
        "贈与税の配偶者控除は、",
        "婚姻期間が10年以上の配偶者から居住用不動産の贈与を受けた場合に適用できる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "婚姻期間は20年以上が必要だから", correct: true },
        { text: "婚姻期間の要件はないから", correct: false },
        { text: "婚姻期間は30年以上が必要だから", correct: false },
      ],
      explanation:
        "誤り。婚姻期間は20年以上が必要です(相続税法21条の6)。",
    },
    {
      segments: [
        "相続時精算課税の適用を受けるための届出書を提出した者は、",
        "その後、いつでもその届出書を撤回して、暦年課税に戻すことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "届出書は撤回できないと定められているから", correct: true },
        { text: "翌年の申告期限までなら撤回できるから", correct: false },
        { text: "贈与者の同意があれば撤回できるから", correct: false },
      ],
      explanation:
        "誤り。届出書は撤回できません(相続税法21条の9第6項)。",
    },
    {
      segments: [
        "相続時精算課税の特別控除額を超える部分に対する贈与税は、",
        "金額に応じて段階的に高くなる累進税率で計算する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "一律20%の税率で計算するから", correct: true },
        { text: "一律10%の税率で計算するから", correct: false },
        { text: "超える部分は非課税だから", correct: false },
      ],
      explanation:
        "誤り。税率は一律20%です(相続税法21条の13)。",
    },
  ],
};
