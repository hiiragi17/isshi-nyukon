import type { Question } from "@/types";

/** q831 宅建士(登録・宅建士証)(宅建業法22条の2・22条の3)。Issue #1516 */
export const takkenshi10: Question = {
  id: "q831",
  topicId: "q16",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q831 参照",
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
  law: "宅建業法22条の2・22条の3",
  scenario:
    "宅地建物取引士証に関して判定せよ。",
  lesson: [
    "宅建士証は登録をしている知事に申請し、有効期間は5年。登録の移転があると効力を失う。事務禁止処分を受けたら提出し、期間満了後に請求すれば返される(22条の2)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引士証が交付された後に登録の移転があったときは、当該宅地建物取引士証は、その効力を失う。",
      ],
      correct: true,
      reasons: [
        { text: "登録の移転があると宅建士証は失効するから", correct: true },
        { text: "有効期間が満了するまでは使えるから", correct: false },
        { text: "住所を書き換えれば使えるから", correct: false },
      ],
      explanation:
        "登録を移すと、それまでの宅建士証は効力を失います。根拠: 22条の2第4項",
    },
    {
      segments: [
        "登録の移転の申請とともに宅地建物取引士証の交付の申請があったときは、移転後の都道府県知事は、",
        "交付の日から5年を有効期間とする宅地建物取引士証を交付しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "有効期間は前の宅建士証の残りの期間だから", correct: true },
        { text: "有効期間は移転の日から3年だから", correct: false },
        { text: "移転後は講習を受けるまで交付できないから", correct: false },
      ],
      explanation:
        "新しい宅建士証の有効期間は、前の宅建士証の残りの期間です。根拠: 22条の2第5項",
    },
    {
      segments: [
        "登録を受けている者は、宅地建物取引士証の交付を、",
        "勤務する事務所の所在地を管轄する都道府県知事に申請することもできる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "申請先は登録をしている知事だから", correct: true },
        { text: "申請先は国土交通大臣だから", correct: false },
        { text: "申請先は住所地の市町村長だから", correct: false },
      ],
      explanation:
        "宅建士証の交付は、登録をしている知事に申請します。根拠: 22条の2第1項",
    },
    {
      segments: [
        "事務の禁止の処分により提出した宅地建物取引士証は、禁止の期間が満了すれば、",
        "提出者の請求がなくても、知事が直ちに返還しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "返還は提出者の請求があった場合だから", correct: true },
        { text: "提出した宅建士証は返還されないから", correct: false },
        { text: "返還には再び講習の受講が必要だから", correct: false },
      ],
      explanation:
        "禁止の期間が終わり、本人が請求すると返されます。根拠: 22条の2第8項",
    },
  ],
};
