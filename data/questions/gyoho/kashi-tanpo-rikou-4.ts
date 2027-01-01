import type { Question } from "@/types";

/** q691 住宅瑕疵担保履行法(住宅瑕疵担保履行法11条・14条・15条)。Issue #1302 */
export const kashiTanpoRikou4: Question = {
  id: "q691",
  topicId: "q35",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q691 参照",
  },
  lawVersion: {
    revisionId: "419AC0000000066_20251001_505AC0000000053",
    verifiedAgainst: "2025-10-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-10-01)が基準日と一致しないため checked とする。",
  },
  category: "宅建業法",
  topic: "住宅瑕疵担保履行法",
  law: "住宅瑕疵担保履行法11条・14条・15条",
  scenario:
    "宅建業者Aが住宅販売瑕疵担保保証金を供託して、自ら売主として新築住宅を販売する場合に関して判定せよ。",
  lesson: [
    "保証金は国債証券や地方債証券などの有価証券でも充てられ、主たる事務所の最寄りの供託所に供託する(11条5項・6項)。",
    "引渡しから10年の責任期間内に、構造耐力上主要な部分などの瑕疵(構造耐力や雨水の浸入に影響のないものは除く)で損害を受けた買主は、保証金から優先して弁済を受けられる(14条1項、品確法94条1項・95条1項)。",
  ],
  choices: [
    {
      segments: [
        "住宅販売瑕疵担保保証金は、国債証券や地方債証券などの有価証券をもって充てることができる。",
      ],
      correct: true,
      reasons: [
        { text: "法律が有価証券での供託を認めているから", correct: true },
        { text: "現金でしか供託できないから", correct: false },
        { text: "株券でなければ認められないから", correct: false },
      ],
      explanation:
        "保証金は、国債証券などの有価証券でも供託できます。根拠: 11条5項",
    },
    {
      segments: [
        "Aは、主たる事務所の最寄りの供託所に保証金を供託する。",
      ],
      correct: true,
      reasons: [
        { text: "供託先は主たる事務所の最寄りの供託所だから", correct: true },
        { text: "住宅の所在地の最寄りの供託所だから", correct: false },
        { text: "国土交通大臣に直接預けるから", correct: false },
      ],
      explanation:
        "保証金は、主たる事務所の最寄りの供託所に供託します。根拠: 11条6項",
    },
    {
      segments: [
        "住宅の構造耐力上主要な部分又は雨水の浸入を防止する部分の瑕疵(構造耐力又は雨水の浸入に影響のないものを除く。)により、引渡しから10年の責任期間内に損害を受けた新築住宅の買主は、保証金について、他の債権者に先立って弁済を受ける権利を有する。",
      ],
      correct: true,
      reasons: [
        { text: "買主には優先して弁済を受ける権利があるから", correct: true },
        { text: "他の債権者と同じ割合で受けるから", correct: false },
        { text: "買主は供託した保証金を利用できないから", correct: false },
      ],
      explanation:
        "買主は、保証金から他の債権者より先に弁済を受けられます。根拠: 14条1項",
    },
    {
      segments: [
        "Aは、供託所の所在地などの説明を、",
        "新築住宅を引き渡した後にすれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "売買契約を締結するまでに書面を交付して説明するから", correct: true },
        { text: "説明は登記の後にするから", correct: false },
        { text: "買主が請求したときだけ説明すれば足りるから", correct: false },
      ],
      explanation:
        "供託所の所在地などは、契約締結までに書面で説明します。根拠: 15条1項",
    },
  ],
};
