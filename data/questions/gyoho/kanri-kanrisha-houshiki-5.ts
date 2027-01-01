import type { Question } from "@/types";

/** q733 重要事項の説明(35条)— 区分所有建物(宅建業法35条1項6号・施行規則16条の2)。Issue #1408 */
export const kanriKanrishaHoushiki5: Question = {
  id: "q733",
  topicId: "q90",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「続けてください」(2027-01-01。q730 以降の20問を続けるかの問いへの返事)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q733 参照",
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
    "宅地建物取引業者Aが、区分所有建物の重要事項を説明する場合に関して判定せよ。",
  lesson: [
    "区分所有建物の固有の説明事項は施行規則16条の2。貸借では、専有部分の利用制限の規約(3号)と管理の委託先(8号)だけ。",
  ],
  choices: [
    {
      segments: [
        "売買の媒介では、一棟の建物の敷地に関する権利の種類及び内容を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "敷地の権利は売買の説明事項だから", correct: true },
        { text: "敷地の権利は登記で確認できるから不要だから", correct: false },
        { text: "貸借でも説明が必要な事項だから", correct: false },
      ],
      explanation:
        "敷地の権利の種類と内容は、売買で説明します。根拠: 施行規則16条の2第1号",
    },
    {
      segments: [
        "建物の貸借の媒介でも、",
        "共用部分に関する規約の定めがあるときは、その内容を説明しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "共用部分の規約は貸借の説明事項に含まれないから", correct: true },
        { text: "貸借でもすべての事項を説明するから", correct: false },
        { text: "規約があれば常に説明するから", correct: false },
      ],
      explanation:
        "貸借で必要なのは、専有部分の利用制限と管理の委託先だけです。根拠: 施行規則16条の2柱書",
    },
    {
      segments: [
        "建物の貸借の媒介では、",
        "専有部分の用途の制限に関する規約があっても、説明する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "利用の制限は貸借でも説明するから", correct: true },
        { text: "貸借は借主が規約に縛られないから", correct: false },
        { text: "専有部分の規約は売買だけの事項だから", correct: false },
      ],
      explanation:
        "ペット禁止などの専有部分の制限は、貸借でも説明します。根拠: 施行規則16条の2第3号・柱書",
    },
    {
      segments: [
        "売買の媒介で、建物の一部を特定の者にのみ使用を許す旨の規約の定めがあっても、",
        "その内容を説明する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "専用使用権の定めは説明事項だから", correct: true },
        { text: "使用している本人に聞けば足りるから", correct: false },
        { text: "貸借だけで説明する事項だから", correct: false },
      ],
      explanation:
        "専用使用権のような定めは、その内容を説明します。根拠: 施行規則16条の2第4号",
    },
  ],
};
