import type { Question } from "@/types";

/** q807 贈与税(相続税法21条の9・21条の12・21条の13)。Issue #1408 */
export const zoyozei6: Question = {
  id: "q807",
  topicId: "q77",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q807 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000073_20260401_506AC0000000008",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "贈与税",
  law: "相続税法21条の9・21条の12・21条の13",
  scenario:
    "相続時精算課税に関して判定せよ。",
  lesson: [
    "相続時精算課税は、原則として贈与者が1月1日で60歳以上、受贈者が18歳以上の推定相続人(直系卑属)で選べる(21条の9)。毎年110万円の基礎控除を差し引いた後、特定贈与者ごとに累計2,500万円の特別控除があり、超えた部分は20%の税率(租税特別措置法70条の3の2、相続税法21条の12・21条の13)。いったん出した届出は撤回できない。",
  ],
  choices: [
    {
      segments: [
        "相続時精算課税を選択した受贈者は、その選択の届出書を撤回することができない。",
      ],
      correct: true,
      reasons: [
        { text: "届出書は撤回できないから", correct: true },
        { text: "翌年なら撤回できるから", correct: false },
        { text: "贈与者の同意があれば撤回できるから", correct: false },
      ],
      explanation:
        "一度選ぶと、取り消せません。根拠: 21条の9第6項",
    },
    {
      segments: [
        "相続時精算課税の特別控除は、特定贈与者ごとに、累計で2,500万円までである。",
      ],
      correct: true,
      reasons: [
        { text: "特別控除は特定贈与者ごとに2,500万円だから", correct: true },
        { text: "受贈者ごとに一生で2,500万円だから", correct: false },
        { text: "毎年2,500万円まで使えるから", correct: false },
      ],
      explanation:
        "控除は、贈与者ごとに累計2,500万円です。根拠: 21条の12第1項",
    },
    {
      segments: [
        "相続時精算課税の特別控除を超える部分の贈与税は、",
        "贈与額に応じた10%から55%の累進税率で計算する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "一律20%の税率で計算するから", correct: true },
        { text: "一律10%の税率で計算するから", correct: false },
        { text: "超える部分は非課税だから", correct: false },
      ],
      explanation:
        "超えた部分は、一律20%で計算します。根拠: 21条の13",
    },
    {
      segments: [
        "相続時精算課税適用者が特定贈与者の推定相続人でなくなった場合でも、その者からの贈与には引き続き相続時精算課税が適用される。",
      ],
      correct: true,
      reasons: [
        { text: "推定相続人でなくなっても適用が続くから", correct: true },
        { text: "直ちに暦年課税に戻るから", correct: false },
        { text: "再度の届出がなければ適用されないから", correct: false },
      ],
      explanation:
        "相続人でなくなっても、精算課税のままです。根拠: 21条の9第5項",
    },
  ],
};
