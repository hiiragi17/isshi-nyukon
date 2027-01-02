import type { Question } from "@/types";

/** q835 保証協会(弁済業務保証金)(宅建業法64条の4第3項・64条の7・64条の8)。Issue #1516 */
export const hoshouKyoukai8: Question = {
  id: "q835",
  topicId: "q32",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q835 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "保証協会(弁済業務保証金)",
  law: "宅建業法64条の4第3項・64条の7・64条の8",
  scenario:
    "宅地建物取引業保証協会の弁済業務に関して判定せよ。",
  lesson: [
    "協会は分担金を受けたら1週間以内に、大臣らが定める供託所に供託する。還付の上限は営業保証金に相当する額。社員になる前の取引も対象で、協会は担保を求められる(64条の7・64条の8・64条の4)。",
  ],
  choices: [
    {
      segments: [
        "保証協会は、社員から弁済業務保証金分担金の納付を受けたときは、その日から1週間以内に、相当する額の弁済業務保証金を供託しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "納付を受けた日から1週間以内に供託するから", correct: true },
        { text: "納付を受けた日から2週間以内だから", correct: false },
        { text: "年に一度まとめて供託すればよいから", correct: false },
      ],
      explanation:
        "協会は、分担金を受けた日から1週間以内に供託します。根拠: 64条の7第1項",
    },
    {
      segments: [
        "社員が社員となる前にその社員と宅地建物取引業に関し取引をした者(宅地建物取引業者を除く。)も、弁済業務保証金について弁済を受ける権利を有する。",
      ],
      correct: true,
      reasons: [
        { text: "社員になる前の取引も対象だから", correct: true },
        { text: "社員になった後の取引に限られるから", correct: false },
        { text: "社員になる前の取引は分担金の額までだから", correct: false },
      ],
      explanation:
        "社員になる前に取引した人も、弁済を受けられます。根拠: 64条の8第1項",
    },
    {
      segments: [
        "弁済業務保証金について弁済を受けることができる額は、",
        "その社員が保証協会に納付した弁済業務保証金分担金の額の範囲内である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "上限は営業保証金に相当する額だから", correct: true },
        { text: "上限は分担金の2倍だから", correct: false },
        { text: "上限は取引の代金の額だから", correct: false },
      ],
      explanation:
        "上限は、社員でなければ供託するはずの営業保証金の額です。根拠: 64条の8第1項",
    },
    {
      segments: [
        "保証協会は、社員となる前の取引により生じた債権の弁済で弁済業務の円滑な運営に支障を生ずるおそれがあると認めるときは、社員に担保の提供を求めることができる。",
      ],
      correct: true,
      reasons: [
        { text: "協会は担保の提供を求めることができるから", correct: true },
        { text: "担保を求めることは禁止されているから", correct: false },
        { text: "担保を求められるのは大臣だけだから", correct: false },
      ],
      explanation:
        "支障のおそれがあれば、協会は社員に担保を求められます。根拠: 64条の4第3項",
    },
  ],
};
