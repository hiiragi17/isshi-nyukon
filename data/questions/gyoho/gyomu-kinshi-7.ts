import type { Question } from "@/types";

/** q841 業務上の規制(禁止事項)(宅建業法47条の2第3項・施行規則16条の11)。Issue #1516 */
export const gyomuKinshi7: Question = {
  id: "q841",
  topicId: "q129",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q841 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は宅地建物取引業法の版。宅地建物取引業法施行規則の版は 332M50004000012_20260401_507M60000802002。",
  },
  category: "宅建業法",
  topic: "業務上の規制(禁止事項)",
  law: "宅建業法47条の2第3項・施行規則16条の11",
  scenario:
    "宅地建物取引業者Aの勧誘などの行為に関して判定せよ。",
  lesson: [
    "迷惑な時間の電話や訪問、私生活や業務の平穏を害する勧誘、手付放棄による解除を正当な理由なく拒むこと、将来の環境などの断定的判断は禁止(規則16条の11)。",
  ],
  choices: [
    {
      segments: [
        "Aの従業者が、勧誘に際し、相手方が迷惑を覚えるような時間に電話することは、禁止されている。",
      ],
      correct: true,
      reasons: [
        { text: "迷惑な時間の電話は禁止行為だから", correct: true },
        { text: "電話は時間を問わず自由だから", correct: false },
        { text: "訪問は禁止だが電話は含まれないから", correct: false },
      ],
      explanation:
        "迷惑な時間の電話や訪問は禁止です。根拠: 規則16条の11第1号ホ",
    },
    {
      segments: [
        "Aの従業者が、相手方の勤務先を訪ねて業務の平穏を害するような方法で勧誘し、相手方を困惑させることは、禁止されている。",
      ],
      correct: true,
      reasons: [
        { text: "業務の平穏を害する勧誘は禁止行為だから", correct: true },
        { text: "勤務先への訪問は私生活ではないので自由だから", correct: false },
        { text: "深夜でなければ問題にならないから", correct: false },
      ],
      explanation:
        "私生活だけでなく、仕事の平穏を害する勧誘も禁止です。根拠: 規則16条の11第1号ヘ",
    },
    {
      segments: [
        "相手方が手付を放棄して契約を解除しようとするときに、Aが、正当な理由なく、その解除を妨げることは、禁止されている。",
      ],
      correct: true,
      reasons: [
        { text: "手付解除を正当な理由なく妨げてはならないから", correct: true },
        { text: "解除を認めるかは業者の自由だから", correct: false },
        { text: "妨げが禁止されるのは引渡し後だけだから", correct: false },
      ],
      explanation:
        "手付放棄による解除を、正当な理由なく拒んだり妨げたりできません。根拠: 規則16条の11第3号",
    },
    {
      segments: [
        "Aの従業者が、宅地の将来の環境について誤解させる断定的判断を提供することは、",
        "利益が生ずることに関するものでない限り、禁止されていない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "将来の環境の断定的判断も禁止されるから", correct: true },
        { text: "環境の説明は自由な宣伝だから", correct: false },
        { text: "禁止されるのは書面で示した場合だけだから", correct: false },
      ],
      explanation:
        "将来の環境や交通の便についての断定的判断も禁止です。根拠: 規則16条の11第1号イ",
    },
  ],
};
