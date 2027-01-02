import type { Question } from "@/types";

/** q857 宅建士(登録・宅建士証)(宅建業法68条・68条の2)。Issue #1516 */
export const takkenshi11: Question = {
  id: "q857",
  topicId: "q16",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の２０問を作って」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q857 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "宅建士(登録・宅建士証)",
  law: "宅建業法68条・68条の2",
  scenario:
    "宅地建物取引士に対する監督に関して判定せよ。",
  lesson: [
    "名義貸しや不正な事務は指示や事務禁止の対象。事務禁止は1年以内。禁止処分に違反したときや不正な手段で登録を受けたときは、登録を消除する(68条・68条の2)。",
  ],
  choices: [
    {
      segments: [
        "他人に自己の名義の使用を許し、当該他人がその名義を使用して宅建士である旨の表示をしたときは、登録をしている知事は、必要な指示をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "名義の使用を許したら指示の対象だから", correct: true },
        { text: "指示できるのは事務禁止の後だから", correct: false },
        { text: "名義貸しは刑事罰だけだから", correct: false },
      ],
      explanation:
        "名義を貸して使われれば、指示の対象になります。根拠: 68条1項2号",
    },
    {
      segments: [
        "宅地建物取引士が、指示に従わないときは、知事は、1年以内の期間を定めて、宅建士としてすべき事務を行うことを禁止することができる。",
      ],
      correct: true,
      reasons: [
        { text: "指示違反には1年以内の事務禁止ができるから", correct: true },
        { text: "禁止の期間に上限はないから", correct: false },
        { text: "指示違反は直ちに登録消除だから", correct: false },
      ],
      explanation:
        "指示に従わなければ、1年以内の事務禁止ができます。根拠: 68条2項",
    },
    {
      segments: [
        "不正の手段により宅地建物取引士証の交付を受けたときは、知事は、その登録を消除しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "不正な交付は登録の消除事由だから", correct: true },
        { text: "宅建士証の返納だけで足りるから", correct: false },
        { text: "消除は知事の裁量だから", correct: false },
      ],
      explanation:
        "宅建士証を不正に受けたら、登録は必ず消除されます。根拠: 68条の2第1項3号",
    },
    {
      segments: [
        "他の知事の登録を受けた宅建士が、自己の県内で不正な事務をした場合でも、当該県の知事は、",
        "指示や事務の禁止をすることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "他県登録者にも指示と事務禁止ができるから", correct: true },
        { text: "登録した知事に通知するしかないから", correct: false },
        { text: "処分できるのは国土交通大臣だけだから", correct: false },
      ],
      explanation:
        "県内で違反があれば、他県登録の宅建士にも指示や事務禁止ができます。根拠: 68条3項・4項",
    },
  ],
};
