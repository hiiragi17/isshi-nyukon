import type { Question } from "@/types";

/** q779 宅建士(登録・宅建士証)(宅建業法68条・68条の2)。Issue #1408 */
export const takkenshi8: Question = {
  id: "q779",
  topicId: "q16",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「業法と税を優先して作る」(2027-01-01)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q779 参照",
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
    "宅地建物取引士に対する監督処分に関して判定せよ。",
  lesson: [
    "指示と事務禁止(1年以内)は、登録をしている知事のほか、行為地の知事もできる。登録の消除は登録をしている知事がする(68条・68条の2)。",
  ],
  choices: [
    {
      segments: [
        "都道府県知事は、他の知事の登録を受けた宅建士が、その都道府県の区域内で不正な事務を行った場合、必要な指示をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "区域内の行為には行為地の知事も指示できるから", correct: true },
        { text: "指示できるのは登録をしている知事だけだから", correct: false },
        { text: "指示は国土交通大臣がするから", correct: false },
      ],
      explanation:
        "区域内での違反には、その知事も指示できます。根拠: 68条3項",
    },
    {
      segments: [
        "宅建士が指示に従わない場合、登録をしている知事は、1年以内の期間を定めて、宅建士としてすべき事務を行うことを禁止できる。",
      ],
      correct: true,
      reasons: [
        { text: "事務の禁止は1年以内で定めるから", correct: true },
        { text: "期間は6か月以内だから", correct: false },
        { text: "指示違反では事務を禁止できないから", correct: false },
      ],
      explanation:
        "指示に従わなければ、1年以内の事務禁止ができます。根拠: 68条2項",
    },
    {
      segments: [
        "登録をしている知事は、宅建士が不正の手段により宅地建物取引士証の交付を受けたときは、その登録を消除しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "不正な手段での交付は必要的な消除事由だから", correct: true },
        { text: "消除は知事の裁量だから", correct: false },
        { text: "事務の禁止にとどまるから", correct: false },
      ],
      explanation:
        "不正の手段で士証の交付を受けると、登録は必ず消除されます。根拠: 68条の2第1項3号",
    },
    {
      segments: [
        "宅建士が事務の禁止の処分に違反したときは、",
        "登録をしている知事は、事情に応じて、登録を消除しないこともできる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "事務禁止処分違反は必ず消除する事由だから", correct: true },
        { text: "再び事務を禁止するだけだから", correct: false },
        { text: "指示をすれば足りるから", correct: false },
      ],
      explanation:
        "事務禁止に違反したら、登録を消除しなければなりません。根拠: 68条の2第1項4号",
    },
  ],
};
