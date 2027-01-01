import type { Question } from "@/types";

/** q693 重要事項の説明(35条)— 区分所有建物(宅建業法35条1項6号・施行規則16条の2)。Issue #1302 */
export const kanriKanrishaHoushiki4: Question = {
  id: "q693",
  topicId: "q90",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q693 参照",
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
    "区分所有建物の売買の媒介における重要事項の説明に関して判定せよ。",
  lesson: [
    "区分所有建物は、敷地の権利、共用部分や専有部分の規約、専用使用権、費用の減免、修繕積立金、管理費、管理の委託先などを説明する(規則16条の2)。",
    "貸借の媒介では、専有部分の利用制限の規約と、管理の委託先だけでよい(規則16条の2の柱書)。",
  ],
  choices: [
    {
      segments: [
        "専有部分の用途その他の利用の制限に関する規約の定めがあるときは、その内容を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "利用の制限の規約は説明事項だから", correct: true },
        { text: "規約は区分所有者だけが見るものだから", correct: false },
        { text: "貸借のときだけ説明するから", correct: false },
      ],
      explanation:
        "専有部分の利用を制限する規約は、説明します。根拠: 規則16条の2第3号",
    },
    {
      segments: [
        "一棟の建物の計画的な維持修繕の費用の積立てを行う旨の規約の定めがあるときは、その内容と、既に積み立てられている額を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "積立ての規約の内容と積立額がともに説明事項だから", correct: true },
        { text: "積立額は管理組合の秘密事項だから", correct: false },
        { text: "内容だけ説明すれば足りるから", correct: false },
      ],
      explanation:
        "修繕積立金は、規約の内容と積立額の両方を説明します。根拠: 規則16条の2第6号",
    },
    {
      segments: [
        "計画的な維持修繕の費用を特定の者にのみ減免する旨の規約の定めがあるときは、その内容を説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "費用を特定の者にだけ減免する規約は説明事項だから", correct: true },
        { text: "減免の規約は説明の対象外だから", correct: false },
        { text: "分譲業者が売主でない場合だけ対象外だから", correct: false },
      ],
      explanation:
        "費用を特定の人だけ減免する規約も、説明します。根拠: 規則16条の2第5号",
    },
    {
      segments: [
        "一棟の建物の維持修繕の実施状況が記録されているときでも、",
        "その内容は説明する必要がない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "記録があるときは、その内容が説明事項だから", correct: true },
        { text: "実施状況は管理業者だけが知るものだから", correct: false },
        { text: "売買では説明事項に含まれないから", correct: false },
      ],
      explanation:
        "修繕の実施状況の記録があれば、内容を説明します。根拠: 規則16条の2第10号",
    },
  ],
};
