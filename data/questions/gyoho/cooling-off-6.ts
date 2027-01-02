import type { Question } from "@/types";

/** q777 クーリングオフ(宅建業法37条の2、施行規則16条の6)。Issue #1408 */
export const coolingOff6: Question = {
  id: "q777",
  topicId: "q4",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「業法と税を優先して作る」(2027-01-01)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q777 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は宅地建物取引業法の版。宅地建物取引業法施行規則の版は 332M50004000012_20260401_507M60000802002。",
  },
  category: "宅建業法",
  topic: "クーリングオフ",
  law: "宅建業法37条の2、施行規則16条の6",
  scenario:
    "クーリング・オフについて告げる書面に関して判定せよ。",
  lesson: [
    "告げるときは書面を交付する。申込者の氏名・住所、売主業者の名称・住所・免許証番号、8日間は撤回・解除できること(引渡しを受け、かつ代金全部を支払った場合を除く)、損害賠償を請求できないこと、書面を発した時に効力が生じること、金銭を全額返すことを記載する(施行規則16条の6)。",
  ],
  choices: [
    {
      segments: [
        "申込みの撤回等について告げる書面には、売主である宅建業者の商号又は名称、住所及び免許証番号を記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "売主業者の名称・住所・免許証番号が記載事項だから", correct: true },
        { text: "免許証番号は記載事項でないから", correct: false },
        { text: "媒介業者の情報だけを記載するから", correct: false },
      ],
      explanation:
        "売主業者の名称・住所・免許証番号を記載します。根拠: 施行規則16条の6第2号",
    },
    {
      segments: [
        "告げる書面には、申込みの撤回又は契約の解除は、その旨を記載した書面を発した時に効力を生ずることを記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "発信時に効力が生じることが記載事項だから", correct: true },
        { text: "到達した時に効力が生じるから", correct: false },
        { text: "効力の時期は記載事項でないから", correct: false },
      ],
      explanation:
        "効力は書面を発した時に生じ、その旨を記載します。根拠: 施行規則16条の6第5号",
    },
    {
      segments: [
        "告げる書面には、撤回や解除があった場合に、受領した手付金その他の金銭の全額を遅滞なく返還することを記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "受領した金銭の全額返還が記載事項だから", correct: true },
        { text: "手付金は返還しなくてよいから", correct: false },
        { text: "返還額は当事者の協議で決めるから", correct: false },
      ],
      explanation:
        "受け取った金銭は、遅滞なく全額を返す旨を記載します。根拠: 施行規則16条の6第6号",
    },
    {
      segments: [
        "宅建業者は、クーリング・オフができる旨とその方法を、",
        "口頭で告げれば、その日から8日の期間が進行する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "書面を交付して告げなければならないから", correct: true },
        { text: "電話で告げれば進行するから", correct: false },
        { text: "契約日から自動的に進行するから", correct: false },
      ],
      explanation:
        "書面を交付して告げないと、8日の期間は進行しません。根拠: 37条の2第1項1号・施行規則16条の6",
    },
  ],
};
