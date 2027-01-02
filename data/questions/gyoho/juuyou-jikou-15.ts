import type { Question } from "@/types";

/** q851 重要事項説明(35条)(宅建業法35条1項14号・施行規則16条の4の3)。Issue #1516 */
export const juuyouJikou15: Question = {
  id: "q851",
  topicId: "q12",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の２０問を作って」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q851 参照",
  },
  lawVersion: {
    revisionId: "332M50004000012_20260401_507M60000802002",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "重要事項説明(35条)",
  law: "宅建業法35条1項14号・施行規則16条の4の3",
  scenario:
    "宅地建物取引業者が、区分所有でない建物の貸借の媒介をする場合の重要事項の説明に関して判定せよ。",
  lesson: [
    "建物の貸借では、契約期間と更新、定期建物賃貸借である旨、終了時に精算する敷金などの精算、管理の委託先の氏名と住所も説明する(規則16条の4の3)。",
  ],
  choices: [
    {
      segments: [
        "契約期間及び契約の更新に関する事項を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "期間と更新は貸借の説明事項だから", correct: true },
        { text: "期間は37条書面だけに書けばよいから", correct: false },
        { text: "更新は法律で決まるので不要だから", correct: false },
      ],
      explanation:
        "貸借では、契約期間と更新について説明します。根拠: 規則16条の4の3第8号",
    },
    {
      segments: [
        "定期建物賃貸借をしようとするときは、その旨を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "定期建物賃貸借である旨は説明事項だから", correct: true },
        { text: "定期借家は別の書面だけで足りるから", correct: false },
        { text: "定期借家は宅地にしか使えないから", correct: false },
      ],
      explanation:
        "定期借家にするなら、そのことを説明します。根拠: 規則16条の4の3第9号",
    },
    {
      segments: [
        "敷金その他の契約終了時に精算することとされている金銭の精算に関する事項を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "終了時に精算する金銭の扱いは説明事項だから", correct: true },
        { text: "敷金は金額を書けば精算は不要だから", correct: false },
        { text: "精算は退去時に初めて説明するから", correct: false },
      ],
      explanation:
        "敷金など、終了時に精算するお金の扱いを説明します。根拠: 規則16条の4の3第11号",
    },
    {
      segments: [
        "当該建物の管理が委託されているときでも、",
        "委託を受けている者の氏名及び住所を説明する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "管理の委託先の氏名と住所は説明事項だから", correct: true },
        { text: "管理は媒介業者が当然にするから", correct: false },
        { text: "委託先は家主に聞けば足りるから", correct: false },
      ],
      explanation:
        "管理を委託していれば、委託先の氏名や商号と住所を説明します。根拠: 規則16条の4の3第12号",
    },
  ],
};
