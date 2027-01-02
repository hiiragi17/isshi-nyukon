import type { Question } from "@/types";

/** q861 事務所・案内所の規制(宅建業法31条の3)。Issue #1516 */
export const jimushoAnnaijo9: Question = {
  id: "q861",
  topicId: "q33",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の２０問を作って」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q861 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "事務所・案内所の規制",
  law: "宅建業法31条の3",
  scenario:
    "宅地建物取引業者の事務所に置く専任の宅地建物取引士に関して判定せよ。",
  lesson: [
    "事務所ごとに省令で定める数の成年の専任の宅建士を置く。業者本人や役員が宅建士で主に従事すれば専任とみなす。不足したら2週間以内に措置をとる(31条の3)。",
  ],
  choices: [
    {
      segments: [
        "個人の業者が宅建士であるときは、その者が自ら主として業務に従事する事務所では、その者は専任の宅建士とみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "業者本人の宅建士は専任とみなすから", correct: true },
        { text: "業者本人は専任に数えないから", correct: false },
        { text: "本人を数えるには別の届出が必要だから", correct: false },
      ],
      explanation:
        "業者本人が宅建士で主に働く事務所では、専任とみなされます。根拠: 31条の3第2項",
    },
    {
      segments: [
        "法人の業者の役員が宅建士であるときは、その者が主として業務に従事する事務所では、その者は専任の宅建士とみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "宅建士の役員は専任とみなすから", correct: true },
        { text: "役員は専任に数えないから", correct: false },
        { text: "役員は代表者に限り数えるから", correct: false },
      ],
      explanation:
        "宅建士の役員も、主に働く事務所では専任とみなされます。根拠: 31条の3第2項",
    },
    {
      segments: [
        "専任の宅建士の数が不足した事務所がある業者は、2週間以内に、規定に適合させるために必要な措置をとらなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "不足したときは2週間以内に措置をとるから", correct: true },
        { text: "措置の期限は30日だから", correct: false },
        { text: "直ちに事務所を廃止するから", correct: false },
      ],
      explanation:
        "不足したら、2週間以内に必要な措置をとります。根拠: 31条の3第3項",
    },
    {
      segments: [
        "専任の宅建士の数が不足する事務所であっても、",
        "新たに開設することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "不足する事務所は開設できないから", correct: true },
        { text: "開設後30日で補えば足りるから", correct: false },
        { text: "仮の届出で開設できるから", correct: false },
      ],
      explanation:
        "基準を満たさない事務所は、開設してはいけません。根拠: 31条の3第3項",
    },
  ],
};
