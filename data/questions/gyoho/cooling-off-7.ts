import type { Question } from "@/types";

/** q820 クーリングオフ(宅建業法37条の2・施行規則16条の6)。Issue #1408 */
export const coolingOff7: Question = {
  id: "q820",
  topicId: "q4",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「レビュー通ってるのならマージして次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q820 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は宅地建物取引業法の版。宅地建物取引業法施行規則の版は 332M50004000012_20260401_507M60000802002。",
  },
  category: "宅建業法",
  topic: "クーリングオフ",
  law: "宅建業法37条の2・施行規則16条の6",
  scenario:
    "宅地建物取引業者Aが自ら売主となり、宅地建物取引業者でないBが事務所等以外の場所で買受けの申込みをした場合のクーリング・オフに関して判定せよ。",
  lesson: [
    "告知は書面で行い、8日を経過すると解除できなくなる。引渡しを受け、かつ代金の全部を支払ったときも解除できない(37条の2第1項・規則16条の6)。",
  ],
  choices: [
    {
      segments: [
        "クーリング・オフができる旨を告げる書面には、買主の氏名及び住所を記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "買主の氏名と住所は告知書面の記載事項だから", correct: true },
        { text: "買主の情報は記載事項でないから", correct: false },
        { text: "住所の記載は任意だから", correct: false },
      ],
      explanation:
        "告知の書面には、買主の氏名と住所も書きます。根拠: 規則16条の6第1号",
    },
    {
      segments: [
        "Aが書面で告げた日から起算して8日を経過するまでに、",
        "Bが代金の全部を支払えば、引渡しを受けていなくても、解除することができなくなる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "引渡しを受け、かつ全額を支払ったときに限るから", correct: true },
        { text: "手付の支払があれば解除できなくなるから", correct: false },
        { text: "代金の半額の支払で解除できなくなるから", correct: false },
      ],
      explanation:
        "解除できなくなるのは、引渡しを受け、かつ代金全部を払ったときです。根拠: 37条の2第1項2号",
    },
    {
      segments: [
        "Bが解除の書面を告知の日から8日目に発送し、Aに10日目に到達した場合、",
        "期間が過ぎて到達したので、解除の効力は生じない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "解除は書面を発した時に効力が生じるから", correct: true },
        { text: "到達した時に効力が生じるから", correct: false },
        { text: "内容証明でなければ無効だから", correct: false },
      ],
      explanation:
        "解除は、書面を発した時に効力が生じます。根拠: 37条の2第2項",
    },
    {
      segments: [
        "Aがクーリング・オフについて書面で告げなかった場合、",
        "引渡し前であっても、申込みの日から8日を経過すれば解除できなくなる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "8日は書面で告げられた日から数えるから", correct: true },
        { text: "8日は契約の日から数えるから", correct: false },
        { text: "告げなくても3日で解除できなくなるから", correct: false },
      ],
      explanation:
        "書面で告げられていなければ、8日の期間は始まりません。根拠: 37条の2第1項1号",
    },
  ],
};
