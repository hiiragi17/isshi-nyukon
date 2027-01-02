import type { Question } from "@/types";

/** q838 免許(基準・欠格事由)(宅建業法3条・3条の2)。Issue #1516 */
export const menkyo8: Question = {
  id: "q838",
  topicId: "q15",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q838 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "免許(基準・欠格事由)",
  law: "宅建業法3条・3条の2",
  scenario:
    "宅地建物取引業の免許に関して判定せよ。",
  lesson: [
    "免許の有効期間は5年。大臣や知事は免許や更新に条件を付けたり変えたりできる。条件は必要最小限で、不当な義務を課してはならない(3条・3条の2)。",
  ],
  choices: [
    {
      segments: [
        "国土交通大臣又は都道府県知事は、免許に条件を付し、及びこれを変更することができる。",
      ],
      correct: true,
      reasons: [
        { text: "免許には条件を付けることも変えることもできるから", correct: true },
        { text: "条件を付けるには国会の承認が必要だから", correct: false },
        { text: "条件は一度付けると変更できないから", correct: false },
      ],
      explanation:
        "免許には条件を付けられ、後で変えることもできます。根拠: 3条の2第1項",
    },
    {
      segments: [
        "免許に付する条件は、宅地建物取引業の適正な運営のために必要であれば、",
        "免許を受ける者に不当な義務を課することとなるものであってもよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "不当な義務を課する条件は付けられないから", correct: true },
        { text: "業者が同意すれば何でも付けられるから", correct: false },
        { text: "条件には内容の制限がないから", correct: false },
      ],
      explanation:
        "条件は必要最小限で、不当な義務を課してはいけません。根拠: 3条の2第2項",
    },
    {
      segments: [
        "免許の更新の際には、",
        "新たに条件を付することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "更新の際にも条件を付けられるから", correct: true },
        { text: "条件は新規の免許にしか付けられないから", correct: false },
        { text: "更新の条件は業者が決めるから", correct: false },
      ],
      explanation:
        "更新のときにも、条件を付けられます。根拠: 3条の2第1項",
    },
    {
      segments: [
        "国土交通大臣の免許の有効期間は、",
        "都道府県知事の免許と異なり、10年である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "どちらの免許も有効期間は5年だから", correct: true },
        { text: "大臣免許の有効期間は3年だから", correct: false },
        { text: "大臣免許に有効期間はないから", correct: false },
      ],
      explanation:
        "大臣の免許も知事の免許も、有効期間は5年です。根拠: 3条2項",
    },
  ],
};
