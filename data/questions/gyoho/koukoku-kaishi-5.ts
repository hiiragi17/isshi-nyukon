import type { Question } from "@/types";

/** q732 広告開始時期の制限・取引態様の明示(宅建業法32条〜34条・36条)。Issue #1408 */
export const koukokuKaishi5: Question = {
  id: "q732",
  topicId: "q73",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「続けてください」(2027-01-01。q730 以降の20問を続けるかの問いへの返事)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q732 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "広告開始時期の制限・取引態様の明示",
  law: "宅建業法32条〜34条・36条",
  scenario:
    "宅地建物取引業者Aの広告と注文に関して判定せよ。",
  lesson: [
    "誇大広告の禁止(32条)、取引態様の明示(34条)がある。未完成の物件は、開発許可や建築確認などの後でなければ広告できない(33条)。",
  ],
  choices: [
    {
      segments: [
        "Aは、広告をするとき、代金や借賃などの対価の額について、著しく事実に相違する表示をしてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "対価の額も誇大広告の禁止の対象だから", correct: true },
        { text: "価格の表示は対象外だから", correct: false },
        { text: "実害がなければ違反にならないから", correct: false },
      ],
      explanation:
        "対価の額や支払方法も、誇大広告の禁止の対象です。根拠: 32条",
    },
    {
      segments: [
        "Aは、広告をするとき、宅地の現在又は将来の利用の制限について、実際のものよりも著しく優良であると人を誤認させる表示をしてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "利用の制限も対象になるから", correct: true },
        { text: "将来のことは対象外だから", correct: false },
        { text: "制限は重要事項説明で足りるから", correct: false },
      ],
      explanation:
        "現在だけでなく将来の利用の制限も対象です。根拠: 32条",
    },
    {
      segments: [
        "Aは、宅地の貸借の媒介に関する広告をするときは、媒介して成立させるという取引態様の別を明示しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "貸借の広告でも明示が必要だから", correct: true },
        { text: "貸借の広告は明示がいらないから", correct: false },
        { text: "明示は契約の時でよいから", correct: false },
      ],
      explanation:
        "取引態様の別は、貸借の広告でも明示します。根拠: 34条1項",
    },
    {
      segments: [
        "Aは、建物の売買の注文を受けた場合に、広告で取引態様の別を明示していたときは、",
        "注文者に改めて明らかにする必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "注文を受けたら改めて遅滞なく明らかにするから", correct: true },
        { text: "広告で示せば足りるから", correct: false },
        { text: "注文者が業者なら不要だから", correct: false },
      ],
      explanation:
        "広告で明示していても、注文を受けたら遅滞なく明らかにします。根拠: 34条2項",
    },
  ],
};
