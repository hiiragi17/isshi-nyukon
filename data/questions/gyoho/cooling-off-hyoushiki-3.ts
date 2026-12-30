import type { Question } from "@/types";

/** q419 クーリングオフ(宅建業法37条の2・施行規則16条の6)。Issue #848 */
export const coolingOffHyoushiki3: Question = {
  id: "q419",
  topicId: "q78",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の５問は確認してtrueにしてまたレビューを通してからマージ」(別セッションから中継)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q419 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は宅建業法の版。施行規則の版は 332M50004000012_20260401_507M60000802002。",
  },
  category: "宅建業法",
  topic: "クーリングオフ",
  law: "宅建業法37条の2・施行規則16条の6",
  scenario:
    "宅建業者Aが自ら売主となり、宅建業者でないBと宅地の売買契約をする場合のクーリングオフに関する次の記述を判定せよ。",
  lesson: [
    "できない場合。事務所等で買受けの申込みをしたとき。書面を交付して告げられた日から起算して8日を経過したとき。引渡しを受け、かつ代金の全部を支払ったとき(37条の2第1項)。",
    "方法と効力。書面で行い、書面を発した時に効力を生ずる(37条の2第2項)。",
  ],
  choices: [
    {
      segments: [
        "BがAの事務所で買受けの申込みをし、後日、喫茶店で売買契約を締結した場合、Bは、クーリングオフによる契約の解除をすることができない。",
      ],
      correct: true,
      reasons: [
        { text: "事務所で申込みをした買主は、対象外だから", correct: true },
        { text: "契約した場所が喫茶店なら、解除できるから", correct: false },
        { text: "宅地の売買には、クーリングオフがないから", correct: false },
      ],
      explanation:
        "その通り。申込みの場所で判断します(37条の2第1項)。",
    },
    {
      segments: [
        "Bが、事務所等でない場所で買受けの申込みをした場合でも、クーリングオフができる旨とその方法を書面で告げられた日から起算して8日を経過したときは、撤回することができない。",
      ],
      correct: true,
      reasons: [
        { text: "書面で告げられてから8日で、できなくなるから", correct: true },
        { text: "期間は、契約日から2週間だから", correct: false },
        { text: "告げられても、引渡しまではいつでも撤回できるから", correct: false },
      ],
      explanation:
        "その通り(37条の2第1項1号)。",
    },
    {
      segments: [
        "Bが、宅地の引渡しを受け、かつ、代金の全部を支払ったときは、クーリングオフによる解除をすることができない。",
      ],
      correct: true,
      reasons: [
        { text: "引渡しと代金全額の支払がそろうと、できないから", correct: true },
        { text: "代金を全部払っても、8日以内ならできるから", correct: false },
        { text: "引渡しだけで、できなくなるから", correct: false },
      ],
      explanation:
        "その通り(37条の2第1項2号)。",
    },
    {
      segments: [
        "クーリングオフによる解除の書面を送付した場合、解除の効力は、",
        "その書面がAに到達した時に生ずる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "書面を発した時に効力が生ずるから", correct: true },
        { text: "Aが承諾した時に生ずるから", correct: false },
        { text: "8日が経過した時に生ずるから", correct: false },
      ],
      explanation:
        "誤り。発した時に効力が生じます(37条の2第2項)。",
    },
  ],
};
