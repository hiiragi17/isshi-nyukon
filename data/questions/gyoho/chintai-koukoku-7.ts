import type { Question } from "@/types";

/** q815 広告規制(賃貸)(宅建業法32条・34条・36条)。Issue #1408 */
export const chintaiKoukoku7: Question = {
  id: "q815",
  topicId: "q11",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「レビュー通ってるのならマージして次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q815 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "広告規制(賃貸)",
  law: "宅建業法32条・34条・36条",
  scenario:
    "宅地建物取引業者の建物の貸借の広告と契約に関して判定せよ。",
  lesson: [
    "未完成物件は、建築確認などの前は広告ができない(33条)。36条の契約締結の制限は、売買と交換(その代理・媒介)が対象で、貸借の媒介・代理は含まれない。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者は、建築確認を受ける前の建物についても、貸借の契約の締結の媒介をすることは、36条の契約締結等の時期の制限には違反しない。",
      ],
      correct: true,
      reasons: [
        { text: "36条の対象は売買と交換だから", correct: true },
        { text: "貸借の媒介も36条で禁止されるから", correct: false },
        { text: "借主の承諾があれば違反しないだけだから", correct: false },
      ],
      explanation:
        "36条の時期の制限は、貸借の媒介には及びません。根拠: 36条",
    },
    {
      segments: [
        "宅地建物取引業者は、建築確認を受ける前の建物について、",
        "貸借の媒介の広告であれば、することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "33条の広告開始時期の制限は業務全体の広告に及ぶから", correct: true },
        { text: "借主が法人なら広告できるから", correct: false },
        { text: "申請中と表示すれば広告できるから", correct: false },
      ],
      explanation:
        "建築確認の前は、貸借の広告もできません。根拠: 33条",
    },
    {
      segments: [
        "貸借の媒介の広告で、建物の交通の利便を実際より著しく有利であると人を誤認させる表示をしても、",
        "契約が成立しなければ、宅地建物取引業法に違反しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "誤認させる表示をすること自体が禁止されるから", correct: true },
        { text: "損害が生じた場合に限り違反だから", correct: false },
        { text: "借主が内見すれば違反でないから", correct: false },
      ],
      explanation:
        "成約や損害がなくても、誇大広告そのものが違反です。根拠: 32条",
    },
    {
      segments: [
        "宅地建物取引業者が貸借の媒介の注文を受けたとき、",
        "注文者が広告を見ていれば、取引態様の別を明らかにしなくてよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "注文を受けたときは遅滞なく明らかにするから", correct: true },
        { text: "貸借では取引態様の明示は不要だから", correct: false },
        { text: "契約書に書けば足りるから", correct: false },
      ],
      explanation:
        "注文を受けたら、遅滞なく取引態様を明らかにします。根拠: 34条2項",
    },
  ],
};
