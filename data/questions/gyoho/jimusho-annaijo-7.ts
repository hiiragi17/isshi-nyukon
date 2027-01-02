import type { Question } from "@/types";

/** q800 事務所・案内所の規制(宅建業法31条の3・50条)。Issue #1408 */
export const jimushoAnnaijo7: Question = {
  id: "q800",
  topicId: "q33",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q800 参照",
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
  law: "宅建業法31条の3・50条",
  scenario:
    "事務所・案内所などに関する規制について判定せよ。",
  lesson: [
    "事務所などには、国土交通省令で定める数の成年者である専任の宅建士を置く。不足したら2週間以内に必要な措置をとる(31条の3)。標識は、事務所等と省令で定める業務場所ごとに掲げる(50条1項)。省令で定める場所の届出は、免許権者と所在地の知事にあらかじめ行う(同条2項)。",
  ],
  choices: [
    {
      segments: [
        "業者(法人の場合はその役員)が宅建士であるときは、その者が自ら主として業務に従事する事務所では、その者を専任の宅建士とみなす。",
      ],
      correct: true,
      reasons: [
        { text: "役員などが宅建士なら専任の宅建士とみなされるから", correct: true },
        { text: "役員は専任の宅建士になれないから", correct: false },
        { text: "みなされるのは代表者に限るから", correct: false },
      ],
      explanation:
        "宅建士である役員は、自分が主に働く事務所の専任の宅建士とみなされます。根拠: 31条の3第2項",
    },
    {
      segments: [
        "既存の事務所が専任の宅建士の数を満たさなくなったときは、業者は、",
        "30日以内に、必要な措置を執らなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "2週間以内に必要な措置を執らなければならないから", correct: true },
        { text: "直ちに事務所を閉じなければならないから", correct: false },
        { text: "次の更新までに措置を執ればよいから", correct: false },
      ],
      explanation:
        "専任の宅建士が不足したら、2週間以内に対応します。根拠: 31条の3第3項",
    },
    {
      segments: [
        "業者は、事務所の公衆の見やすい場所に、国土交通省令で定める標識を掲げなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "事務所には標識の掲示義務があるから", correct: true },
        { text: "標識は案内所に限るから", correct: false },
        { text: "免許証を掲げれば足りるから", correct: false },
      ],
      explanation:
        "事務所には、見やすい場所に標識を掲げます。根拠: 50条1項",
    },
    {
      segments: [
        "専任の宅建士を置くべき案内所を設ける業者は、あらかじめ、免許権者と案内所の所在地を管轄する知事に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "案内所の届出は免許権者と所在地の知事の両方が相手だから", correct: true },
        { text: "所在地の市町村長に届け出るから", correct: false },
        { text: "設置してから10日以内に届け出るから", correct: false },
      ],
      explanation:
        "届出は、前もって、免許権者と現地の知事にします。根拠: 50条2項",
    },
  ],
};
