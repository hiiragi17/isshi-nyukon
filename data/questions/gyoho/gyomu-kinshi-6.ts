import type { Question } from "@/types";

/** q776 業務上の規制(禁止事項)(宅建業法47条の2第3項、施行規則16条の11)。Issue #1408 */
export const gyomuKinshi6: Question = {
  id: "q776",
  topicId: "q129",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「業法と税を優先して作る」(2027-01-01)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q776 参照",
  },
  lawVersion: {
    revisionId: "332M50004000012_20260401_507M60000802002",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "業務上の規制(禁止事項)",
  law: "宅建業法47条の2第3項、施行規則16条の11",
  scenario:
    "宅地建物取引業者の勧誘に関して判定せよ。",
  lesson: [
    "勧誘の前に、業者の名称・勧誘者の氏名・勧誘目的を告げる。断る意思を示した相手への勧誘の継続、迷惑な時間の電話や訪問、判断に必要な時間を与えないこと、預り金の返還拒否も禁止(施行規則16条の11)。",
  ],
  choices: [
    {
      segments: [
        "宅建業者は、勧誘に先立って、商号又は名称、勧誘する者の氏名、勧誘の目的を告げずに勧誘を行ってはならない。",
      ],
      correct: true,
      reasons: [
        { text: "勧誘の前に名称・氏名・目的を告げる必要があるから", correct: true },
        { text: "契約の直前に告げれば足りるから", correct: false },
        { text: "尋ねられた場合に告げれば足りるから", correct: false },
      ],
      explanation:
        "勧誘の前に、名称・氏名・目的を告げます。根拠: 施行規則16条の11第1号ハ",
    },
    {
      segments: [
        "相手方が契約を締結しない旨の意思を表示したときは、宅建業者は、その勧誘を継続してはならない。",
      ],
      correct: true,
      reasons: [
        { text: "断った相手への勧誘の継続は禁止だから", correct: true },
        { text: "条件を変えれば勧誘を続けられるから", correct: false },
        { text: "書面で断られた場合に限られるから", correct: false },
      ],
      explanation:
        "断る意思が示されたら、勧誘を続けられません。根拠: 施行規則16条の11第1号ニ",
    },
    {
      segments: [
        "相手方が申込みの撤回をするに際し、宅建業者は、既に受領した預り金の返還を拒んではならない。",
      ],
      correct: true,
      reasons: [
        { text: "撤回時の預り金の返還拒否は禁止だから", correct: true },
        { text: "預り金は違約金に充てられるから", correct: false },
        { text: "業者の承諾がなければ撤回できないから", correct: false },
      ],
      explanation:
        "撤回されたら、受け取った預り金を返します。根拠: 施行規則16条の11第2号",
    },
    {
      segments: [
        "宅建業者は、勧誘の相手方に対し、",
        "正当な理由がなくても、契約するかを判断するために必要な時間を与えることを拒むことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "正当な理由なく時間を与えないことは禁止だから", correct: true },
        { text: "他に購入希望者がいれば拒めるから", correct: false },
        { text: "時間を与える義務は売主にしかないから", correct: false },
      ],
      explanation:
        "正当な理由なく、判断に必要な時間を与えないことは禁止です。根拠: 施行規則16条の11第1号ロ",
    },
  ],
};
