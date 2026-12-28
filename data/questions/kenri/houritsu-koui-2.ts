import type { Question } from "@/types";

/** q362 任意規定・追認・原状回復(民法91条・108条・119条・121条の2)。Issue #848 */
export const houritsuKoui2: Question = {
  id: "q362",
  topicId: "q205",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「#998はtrueにしてレビューが通ったらマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q362 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "任意規定・追認・原状回復",
  law: "民法91条・108条・119条・121条の2",
  scenario:
    "法律行為の効力に関する場面を考える。",
  lesson: [
    "意思と無効。公の秩序に関しない規定と違う意思を表示したときは、その意思に従う(91条)。無効な行為は追認しても効力を生じない。無効と知って追認したときは、新たな行為をしたとみなす(119条)。",
    "後始末と双方代理。無効な行為で給付を受けた者は原状に戻す義務を負う。行為の時に意思能力がなかった者は、現に利益を受けている限度で返す(121条の2)。相手方の代理や双方代理は、債務の履行と本人の許諾がある場合を除き、無権代理とみなす(108条1項)。",
  ],
  choices: [
    {
      segments: [
        "法律行為の当事者が、法令中の公の秩序に関しない規定と異なる意思を表示したときは、その意思に従う。",
      ],
      correct: true,
      reasons: [
        { text: "公の秩序に関しない規定は、当事者の意思が優先するから", correct: true },
        { text: "法令の規定と異なる意思は、すべて無効だから", correct: false },
        { text: "異なる意思が認められるのは、書面にした場合だけだから", correct: false },
      ],
      explanation:
        "その通り。任意規定は当事者の意思で変えられます(民法91条)。",
    },
    {
      segments: [
        "無効な行為は、当事者が無効であることを知って追認すれば、",
        "その行為の時にさかのぼって有効になる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "無効を知って追認すると、新たな行為をしたとみなされるから", correct: true },
        { text: "無効な行為は、どのような形でも新たに行えないから", correct: false },
        { text: "追認には相手方の承諾が必要だから", correct: false },
      ],
      explanation:
        "誤り。さかのぼらず、追認の時に新しく行為をした扱いです(民法119条)。",
    },
    {
      segments: [
        "意思能力を有しないで契約をした者は、その契約に基づいて受け取った物について、現に利益を受けている限度で返還の義務を負う。",
      ],
      correct: true,
      reasons: [
        { text: "意思能力がなかった者の返還は、現存利益の限度だから", correct: true },
        { text: "意思能力がなかった者は、何も返さなくてよいから", correct: false },
        { text: "意思能力がなかった者も、受けた全部と利息を返すから", correct: false },
      ],
      explanation:
        "その通り。残っている利益の範囲で返します(民法121条の2第3項)。",
    },
    {
      segments: [
        "同一の法律行為について、当事者双方の代理人としてした行為は、債務の履行及び本人があらかじめ許諾した行為を除き、代理権を有しない者がした行為とみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "双方代理は、例外を除いて無権代理とみなされるから", correct: true },
        { text: "双方代理は、例外なく有効だから", correct: false },
        { text: "双方代理は、常に無効で追認もできないから", correct: false },
      ],
      explanation:
        "その通り。例外にあたらなければ無権代理の扱いです(民法108条1項)。",
    },
  ],
};
