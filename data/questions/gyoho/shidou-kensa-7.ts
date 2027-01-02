import type { Question } from "@/types";

/** q862 指導・報告・立入検査(宅建業法71条)。Issue #1516 */
export const shidouKensa7: Question = {
  id: "q862",
  topicId: "q295",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の２０問を作って」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q862 参照",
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
  law: "宅建業法71条",
  scenario:
    "宅地建物取引業者に対する指導・助言・勧告に関して判定せよ。",
  lesson: [
    "大臣は全ての業者に、知事は県内で業を営む業者に、適正な運営と健全な発達のため必要な指導・助言・勧告をすることができる(71条)。",
  ],
  choices: [
    {
      segments: [
        "国土交通大臣は、すべての宅地建物取引業者に対して、必要な指導、助言及び勧告をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "大臣は全ての業者に指導できるから", correct: true },
        { text: "大臣は大臣免許の業者にだけできるから", correct: false },
        { text: "大臣は知事の同意が必要だから", correct: false },
      ],
      explanation:
        "大臣は、全ての業者に指導などができます。根拠: 71条",
    },
    {
      segments: [
        "都道府県知事は、当該都道府県の区域内で宅建業を営む業者に対して、他の知事の免許を受けた者であっても、必要な指導をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "知事は県内で営む業者に指導できるから", correct: true },
        { text: "知事は自県の免許業者にだけできるから", correct: false },
        { text: "他県免許の業者には大臣だけができるから", correct: false },
      ],
      explanation:
        "知事は、県内で業を営む業者なら、他県の免許でも指導できます。根拠: 71条",
    },
    {
      segments: [
        "指導、助言及び勧告は、業者の適正な運営の確保や健全な発達を図るため必要な場合に行うことができる。",
      ],
      correct: true,
      reasons: [
        { text: "目的は適正運営と健全な発達だから", correct: true },
        { text: "指導は違反があった場合に限るから", correct: false },
        { text: "指導は業者の申出がある場合に限るから", correct: false },
      ],
      explanation:
        "目的は、適正な運営の確保と健全な発達です。根拠: 71条",
    },
    {
      segments: [
        "知事は、他の知事の免許を受けた業者には、県内で業を営んでいても、",
        "指導や勧告をすることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "県内で営む業者には免許を問わず指導できるから", correct: true },
        { text: "他県の業者は大臣に任せるから", correct: false },
        { text: "免許した知事の依頼が必要だから", correct: false },
      ],
      explanation:
        "県内で業を営んでいれば、他県免許でも指導できます。根拠: 71条",
    },
  ],
};
