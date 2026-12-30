import type { Question } from "@/types";

/** q424 重要事項の説明(35条)— 区分所有建物(宅建業法35条1項6号・施行規則16条の2)。Issue #848 */
export const kanriKanrishaHoushiki3: Question = {
  id: "q424",
  topicId: "q90",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q424 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は宅建業法の版。施行規則の版は 332M50004000012_20260401_507M60000802002。",
  },
  category: "宅建業法",
  topic: "重要事項の説明(35条)— 区分所有建物",
  law: "宅建業法35条1項6号・施行規則16条の2",
  scenario:
    "宅建業者が区分所有建物の取引を媒介する場合の重要事項の説明に関する次の記述を判定せよ。なお、説明の相手方は宅建業者でないものとする。",
  lesson: [
    "売買・交換。管理費用の額、管理の委託先、管理業者管理者方式である旨などを説明する(施行規則16条の2)。",
    "貸借。区分所有建物に固有の事項は、専有部分の利用制限の規約と、管理の委託先だけを説明する(16条の2柱書)。",
  ],
  choices: [
    {
      segments: [
        "売買の媒介では、管理組合から管理事務の委託を受けているマンション管理業者が管理者等である場合、その旨を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "管理業者が管理者等である旨は、説明事項だから", correct: true },
        { text: "管理者の氏名は、説明事項に一切含まれないから", correct: false },
        { text: "この方式は禁止されていて、取引できないから", correct: false },
      ],
      explanation:
        "その通り(施行規則16条の2第9号)。",
    },
    {
      segments: [
        "売買の媒介では、その建物の所有者が負担しなければならない通常の管理費用の額を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "通常の管理費用の額は、説明事項だから", correct: true },
        { text: "管理費用は、引渡し後に知らせればよいから", correct: false },
        { text: "管理費用は、契約書面にだけ書けばよいから", correct: false },
      ],
      explanation:
        "その通り(施行規則16条の2第7号)。",
    },
    {
      segments: [
        "貸借の媒介でも、一棟の建物とその敷地の管理が委託されているときは、委託を受けている者の氏名(法人は商号又は名称)と住所を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "管理の委託先は、貸借でも説明事項だから", correct: true },
        { text: "貸借では、区分所有建物に固有の事項は一つもないから", correct: false },
        { text: "委託先は、売買の場合にだけ説明するから", correct: false },
      ],
      explanation:
        "その通り(施行規則16条の2第8号・柱書)。",
    },
    {
      segments: [
        "貸借の媒介でも、管理業者が管理者等である場合には、",
        "その旨を区分所有建物に固有の重要事項として説明しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "貸借で説明するのは、第3号と第8号だけだから", correct: true },
        { text: "貸借では、重要事項の説明そのものが不要だから", correct: false },
        { text: "貸借では、第1号から第10号まで全部を説明するから", correct: false },
      ],
      explanation:
        "誤り。貸借では含まれません(施行規則16条の2柱書)。",
    },
  ],
};
