import type { Question } from "@/types";

/** q813 重要事項の説明(35条)— 区分所有建物(宅建業法35条1項6号・施行規則16条の2)。Issue #1408 */
export const kanriKanrishaHoushiki6: Question = {
  id: "q813",
  topicId: "q90",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「レビュー通ってるのならマージして次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q813 参照",
  },
  lawVersion: {
    revisionId: "332M50004000012_20260401_507M60000802002",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "重要事項の説明(35条)— 区分所有建物",
  law: "宅建業法35条1項6号・施行規則16条の2",
  scenario:
    "区分所有建物の重要事項の説明に関して判定せよ。",
  lesson: [
    "区分所有建物の売買では、敷地の権利、共用部分や専有部分の利用制限の規約、積立金、通常の管理費用、管理の委託先などを説明する。貸借では、専有部分の利用制限の規約と管理の委託先を説明する(規則16条の2)。",
  ],
  choices: [
    {
      segments: [
        "区分所有建物の売買の媒介では、共用部分に関する規約の定めがあるときは、その案の段階であっても、その内容を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "共用部分の規約は案を含めて説明事項だから", correct: true },
        { text: "成立した規約に限るから", correct: false },
        { text: "貸借の場合だけ説明するから", correct: false },
      ],
      explanation:
        "共用部分の規約は、案の段階でも説明します。根拠: 規則16条の2第2号",
    },
    {
      segments: [
        "区分所有建物の貸借の媒介では、",
        "計画的な維持修繕のための費用の積立額を説明しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "積立金は貸借の場合の説明事項でないから", correct: true },
        { text: "貸借でも規約の内容はすべて説明するから", correct: false },
        { text: "借主が業者でなければ必要だから", correct: false },
      ],
      explanation:
        "貸借で説明するのは、専有部分の利用制限の規約と管理の委託先です。根拠: 規則16条の2",
    },
    {
      segments: [
        "区分所有建物の売買の媒介では、敷地に関する権利について、",
        "所有権である場合に限り、その内容を説明すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "敷地の権利の種類と内容を説明するから", correct: true },
        { text: "借地権の場合は説明が不要だから", correct: false },
        { text: "敷地は登記を見れば分かるから", correct: false },
      ],
      explanation:
        "敷地の権利は、所有権以外でも種類と内容を説明します。根拠: 規則16条の2第1号",
    },
    {
      segments: [
        "区分所有建物の管理が委託されている場合、",
        "委託先の氏名は説明するが、住所の説明は不要である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "氏名(商号)と住所(主たる事務所の所在地)を説明するから", correct: true },
        { text: "委託料の額だけを説明すればよいから", correct: false },
        { text: "委託の有無だけを説明すればよいから", correct: false },
      ],
      explanation:
        "管理の委託先は、氏名と住所の両方を説明します。根拠: 規則16条の2第8号",
    },
  ],
};
