import type { Question } from "@/types";

/** q437 指導・報告・立入検査(宅建業法72条)。Issue #848 */
export const shidouKensa3: Question = {
  id: "q437",
  topicId: "q295",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の5問(q435〜q439)を進めてください。これまでの流れ(確認して verified: true、レビューを通ったらマージ)の範囲です。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q437 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "指導・報告・立入検査",
  law: "宅建業法72条",
  scenario:
    "宅地建物取引業者や宅地建物取引士に対する監督について、次の記述を判定せよ。",
  lesson: [
    "取引士の報告。国土交通大臣は全ての取引士に、知事は登録した取引士と区域内で事務を行う取引士に、事務の報告を求められる(72条3項)。",
    "内閣総理大臣の調査。内閣総理大臣が業者に報告を求め、又は立入検査をするときは、あらかじめ国土交通大臣に協議する(72条6項)。",
  ],
  choices: [
    {
      segments: [
        "国土交通大臣は、宅地建物取引士の事務の適正な遂行を確保するため必要があると認めるときは、全ての宅地建物取引士に対して、その事務について必要な報告を求めることができる。",
      ],
      correct: true,
      reasons: [
        { text: "大臣は、全ての取引士に報告を求められるから", correct: true },
        { text: "大臣が求められるのは、大臣免許の業者の取引士だけだから", correct: false },
        { text: "取引士への報告の要求は、登録した知事だけができるから", correct: false },
      ],
      explanation:
        "その通り(72条3項)。",
    },
    {
      segments: [
        "都道府県知事は、他の都道府県知事の登録を受けた宅地建物取引士が、その区域内で事務を行っていても、",
        "その事務について報告を求めることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "区域内で事務を行う取引士にも、報告を求められるから", correct: true },
        { text: "知事が求められるのは、登録した取引士だけだから", correct: false },
        { text: "他県の取引士には、大臣しか関与できないから", correct: false },
      ],
      explanation:
        "誤り。報告を求められます(72条3項)。",
    },
    {
      segments: [
        "国土交通大臣は、宅地建物取引士に対して事務の報告を求めるほか、",
        "その取引士の自宅に立ち入り、書類を検査させることもできる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "取引士に対する権限は、報告の徴収だけだから", correct: true },
        { text: "自宅の立入検査は、知事の権限だから", correct: false },
        { text: "取引士には、報告の要求もできないから", correct: false },
      ],
      explanation:
        "誤り。取引士には報告のみです(72条3項)。",
    },
    {
      segments: [
        "内閣総理大臣は、72条2項の規定により宅地建物取引業者に報告を求めるときは、",
        "国土交通大臣に事前の協議をする必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "あらかじめ、国土交通大臣に協議するから", correct: true },
        { text: "内閣総理大臣には、報告を求める権限がないから", correct: false },
        { text: "協議は、立入検査の後にすれば足りるから", correct: false },
      ],
      explanation:
        "誤り。事前に協議します(72条6項)。",
    },
  ],
};
