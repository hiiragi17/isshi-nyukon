import type { Question } from "@/types";

/** q295 指導・助言・勧告と、報告の徴収・立入検査(○1つ) */
export const shidouKensa: Question = {
  id: "q295",
  topicId: "q295",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #909)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにして」で verified: true にした。人は原文を確認していない。記録は docs/verification/gyoho-verification.md の q295",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "宅建業法",
  topic: "指導・報告・立入検査",
  law: "宅地建物取引業法71条・72条・83条",
  scenario: "宅地建物取引業者に対する指導や立入検査について、次の記述を判定せよ。",
  lesson: [
    "国土交通大臣はすべての宅建業者に、都道府県知事はその区域内で宅建業を営む宅建業者に、指導・助言・勧告ができる。",
    "宅建業の適正な運営に必要があるときは、業務について報告を求め、事務所などに立ち入って帳簿や書類を検査させることができる。",
    "立入検査をする職員は身分を示す証明書を携帯し、関係人の請求があれば示す。",
    "報告をしない、うその報告をする、検査を拒むなどは、50万円以下の罰金。",
  ],
  choices: [
    {
      segments: [
        "国土交通大臣は、すべての宅地建物取引業者に対して、",
        "宅地建物取引業の適正な運営を確保するため必要な指導、助言及び勧告をすることができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "国土交通大臣は、免許権者でなくても指導・助言・勧告ができるから",
          correct: true,
        },
        {
          text: "指導ができるのは、大臣の免許を受けた業者に対してだけだから",
          correct: false,
        },
        {
          text: "勧告は、裁判所の許可がなければできないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。対象はすべての宅建業者です(71条)。",
    },
    {
      segments: [
        "都道府県知事は、他の都道府県知事の免許を受けた宅地建物取引業者が、その都道府県の区域内で宅地建物取引業を営んでいても、",
        "その業者に指導、助言及び勧告をすることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "区域内で宅建業を営む業者には、免許権者でなくても指導などができるから",
          correct: true,
        },
        {
          text: "指導ができるのは、免許を与えた知事だけだから",
          correct: false,
        },
        {
          text: "他県の業者への指導は、国土交通大臣だけができるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。区域内で営む業者なら指導できます(71条)。",
    },
    {
      segments: [
        "宅地建物取引業者の事務所に立入検査をする職員は、身分を示す証明書を携帯していれば、",
        "関係人の請求があっても、これを提示する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "関係人の請求があったときは、証明書を提示しなければならないから",
          correct: true,
        },
        {
          text: "証明書は、携帯していれば見せなくてよいから",
          correct: false,
        },
        {
          text: "立入検査には、証明書の携帯も必要ないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。請求があれば提示します(72条4項)。",
    },
    {
      segments: [
        "宅地建物取引業者が、都道府県知事から業務について必要な報告を求められたのに報告をしなかった場合でも、",
        "罰則が科されることはない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "報告をしない者は、50万円以下の罰金の対象だから",
          correct: true,
        },
        {
          text: "報告は任意の協力だから",
          correct: false,
        },
        {
          text: "罰則があるのは、うその報告をした場合だけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。50万円以下の罰金の対象です(83条1項5号)。",
    },
  ],
};
