import type { Question } from "@/types";

/** q390 指導・報告・立入検査(宅地建物取引業法72条・83条)。Issue #848 */
export const shidouKensa2: Question = {
  id: "q390",
  topicId: "q295",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「q390〜q394をtrueにして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q390 参照",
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
  law: "宅地建物取引業法72条・83条",
  scenario:
    "宅地建物取引業者に対する報告の徴収と立入検査について、次の記述を判定せよ。",
  lesson: [
    "報告と検査。国土交通大臣は宅建業を営むすべての者に、都道府県知事はその区域内で宅建業を営む者に、適正な運営の確保に必要があると認めるときは、報告を求め、立入検査をさせることができる(72条1項)。",
    "権限の性質と罰則。立入検査の権限は、犯罪捜査のためのものではない(72条5項)。検査を拒み、妨げ、忌避した者は、50万円以下の罰金(83条1項6号)。",
  ],
  choices: [
    {
      segments: [
        "都道府県知事は、その都道府県の区域内で宅地建物取引業を営む者に対し、適正な運営を確保するため必要があると認めるときは、業務について必要な報告を求めることができる。",
      ],
      correct: true,
      reasons: [
        { text: "区域内で営む者には、知事が報告を求められるから", correct: true },
        { text: "報告を求められるのは、国土交通大臣だけだから", correct: false },
        { text: "知事が報告を求めるには、裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "その通り。知事は区域内で営む者に報告を求められます(72条1項)。",
    },
    {
      segments: [
        "国土交通大臣は、宅地建物取引業を営むすべての者に対し、適正な運営を確保するため必要があると認めるときは、その職員に事務所へ立ち入らせ、帳簿や書類を検査させることができる。",
      ],
      correct: true,
      reasons: [
        { text: "大臣は、すべての者に立入検査ができるから", correct: true },
        { text: "大臣が検査できるのは、大臣免許の業者だけだから", correct: false },
        { text: "帳簿や書類は、検査の対象にならないから", correct: false },
      ],
      explanation:
        "その通り。大臣の権限はすべての者に及びます(72条1項)。",
    },
    {
      segments: [
        "宅地建物取引業を営む者に対する72条1項の立入検査の権限は、犯罪捜査のために認められたものと解してはならない。",
      ],
      correct: true,
      reasons: [
        { text: "立入検査は行政上の監督で、犯罪捜査ではないから", correct: true },
        { text: "立入検査は、犯罪捜査の手段として定められているから", correct: false },
        { text: "立入検査には、捜索の令状が必要だから", correct: false },
      ],
      explanation:
        "その通り。犯罪捜査のための権限ではありません(72条5項)。",
    },
    {
      segments: [
        "宅地建物取引業者が、72条1項の規定による立入検査を拒んだ場合でも、",
        "罰則が科されることはない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "検査を拒むと、50万円以下の罰金の対象だから", correct: true },
        { text: "検査に応じるかどうかは、業者の自由だから", correct: false },
        { text: "罰則があるのは、帳簿を隠した場合だけだから", correct: false },
      ],
      explanation:
        "誤り。50万円以下の罰金の対象です(83条1項6号)。",
    },
  ],
};
