import type { Question } from "@/types";

/** q819 住宅瑕疵担保履行法(住宅瑕疵担保履行法11条〜15条)。Issue #1408 */
export const kashiTanpoRikou7: Question = {
  id: "q819",
  topicId: "q35",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「レビュー通ってるのならマージして次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q819 参照",
  },
  lawVersion: {
    revisionId: "419AC0000000066_20251001_505AC0000000053",
    verifiedAgainst: "2025-10-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日が基準日と一致しない法令があるため checked とする。",
  },
  category: "宅建業法",
  topic: "住宅瑕疵担保履行法",
  law: "住宅瑕疵担保履行法11条〜15条",
  scenario:
    "住宅瑕疵担保履行法に関して判定せよ。なお、宅地建物取引業者Aは自ら売主として新築住宅を宅地建物取引業者でないBに引き渡し、住宅販売瑕疵担保保証金の供託をしているものとする。",
  lesson: [
    "供託業者は、契約を締結するまでに供託所の所在地などを書面で説明する(15条)。買主は一定の場合に保証金の還付を受けられ、他の債権者に先立って弁済を受ける(14条)。",
  ],
  choices: [
    {
      segments: [
        "構造耐力上主要な部分の瑕疵により損害を受けたBは、その代金返還請求権又は損害賠償請求権に関し、保証金について他の債権者に先立って弁済を受ける権利を有する。",
      ],
      correct: true,
      reasons: [
        { text: "買主には保証金の優先弁済権があるから", correct: true },
        { text: "他の債権者と按分するから", correct: false },
        { text: "権利があるのは保険の場合だけだから", correct: false },
      ],
      explanation:
        "構造耐力上主要な部分や雨水の浸入を防ぐ部分の瑕疵なら、買主は保証金から他の債権者より先に支払を受けられます。根拠: 14条1項",
    },
    {
      segments: [
        "Bは、構造耐力上主要な部分の瑕疵による損害賠償請求権について債務名義を取得したときは、保証金の還付を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "債務名義の取得は還付請求ができる場合だから", correct: true },
        { text: "Aの承諾が常に必要だから", correct: false },
        { text: "還付を請求できるのはAの死亡時だけだから", correct: false },
      ],
      explanation:
        "構造耐力上主要な部分や雨水の浸入を防ぐ部分の瑕疵による請求権で、債務名義があれば、還付を請求できます。根拠: 14条1項・2項1号",
    },
    {
      segments: [
        "Aは、供託所の所在地などを、Bとの売買契約を締結するまでに、書面を交付して説明しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "契約締結までの書面の説明義務だから", correct: true },
        { text: "引渡しまでに口頭で足りるから", correct: false },
        { text: "説明は保険の場合に限るから", correct: false },
      ],
      explanation:
        "供託所の所在地などは、契約の前に書面で説明します。根拠: 15条1項",
    },
    {
      segments: [
        "Aは、住宅販売瑕疵担保保証金を、",
        "金銭でのみ供託しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "国債などの有価証券をもって充てることができるから", correct: true },
        { text: "株式でも自由に充てられるから", correct: false },
        { text: "不動産でも充てられるから", correct: false },
      ],
      explanation:
        "国債や地方債などの有価証券でも供託できます。根拠: 11条5項",
    },
  ],
};
