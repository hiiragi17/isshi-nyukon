import type { Question } from "@/types";

/** q830 重要事項説明(35条)(宅建業法35条1項6号・施行規則16条の2)。Issue #1516 */
export const juuyouJikou13: Question = {
  id: "q830",
  topicId: "q12",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q830 参照",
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
  law: "宅建業法35条1項6号・施行規則16条の2",
  scenario:
    "宅地建物取引業者が、区分所有建物の売買の媒介をする場合の重要事項の説明に関して判定せよ。",
  lesson: [
    "区分所有建物の売買では、敷地の権利の種類と内容、規約の定め、修繕積立金の規約と積立額、通常の管理費用の額、管理の委託先なども説明する(規則16条の2)。",
  ],
  choices: [
    {
      segments: [
        "当該建物を所有するための一棟の建物の敷地に関する権利の種類及び内容を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "敷地の権利の種類と内容は説明事項だから", correct: true },
        { text: "敷地の権利は登記で分かるので対象外だから", correct: false },
        { text: "貸借の場合にだけ説明する事項だから", correct: false },
      ],
      explanation:
        "区分所有建物の売買では、敷地の権利の種類と内容を説明します。根拠: 規則16条の2第1号",
    },
    {
      segments: [
        "一棟の建物及びその敷地の管理が委託されているときは、委託を受けている者の氏名又は商号及び住所を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "管理の委託先は説明事項だから", correct: true },
        { text: "委託していることだけ説明すればよいから", correct: false },
        { text: "買主から質問があるときだけ説明するから", correct: false },
      ],
      explanation:
        "管理を委託していれば、委託先の氏名や商号と住所を説明します。根拠: 規則16条の2第8号",
    },
    {
      segments: [
        "一棟の建物の計画的な維持修繕のための費用の積立てを行う旨の規約の定めがあるときは、その内容及び既に積み立てられている額を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "積立ての規約と積立額はどちらも説明事項だから", correct: true },
        { text: "規約の内容だけ説明すれば足りるから", correct: false },
        { text: "積立額は引渡し後に知らせればよいから", correct: false },
      ],
      explanation:
        "修繕積立ての定めがあれば、内容と、今までに積み立てた額を説明します。根拠: 規則16条の2第6号",
    },
    {
      segments: [
        "当該建物の所有者が負担しなければならない通常の管理費用の額は、",
        "買主が管理組合に確認すればよいので、説明する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "通常の管理費用の額は説明事項だから", correct: true },
        { text: "管理費は貸借の場合だけの事項だから", correct: false },
        { text: "金額は重要事項に含まれないから", correct: false },
      ],
      explanation:
        "所有者が負担する通常の管理費の額は、説明しなければなりません。根拠: 規則16条の2第7号",
    },
  ],
};
