import type { Question } from "@/types";

/** q637 指導・報告・立入検査(宅建業法71条・72条)。Issue #1302 */
export const shidouKensa5: Question = {
  id: "q637",
  topicId: "q295",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q637 参照",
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
  law: "宅建業法71条・72条",
  scenario:
    "宅地建物取引業者と宅地建物取引士に対する監督に関して、次の記述を判定せよ。",
  lesson: [
    "指導と報告。大臣は全ての業者、知事は区域内で営む業者に指導等ができる(71条)。大臣と知事は必要があれば報告を求め、立入検査ができる(72条1項)。",
    "取引士。大臣は全ての取引士に、知事は登録した取引士と区域内で事務を行う取引士に、事務の報告を求められる(72条3項)。",
  ],
  choices: [
    {
      segments: [
        "都道府県知事は、その登録を受けている宅地建物取引士に対して、事務について必要な報告を求めることができる。",
      ],
      correct: true,
      reasons: [
        { text: "登録している知事に権限があるから", correct: true },
        { text: "大臣だけが報告を求められるから", correct: false },
        { text: "業者にしか報告は求められないから", correct: false },
      ],
      explanation:
        "登録している知事は、取引士に事務の報告を求められます。根拠: 72条3項",
    },
    {
      segments: [
        "都道府県知事は、他の都道府県知事の登録を受けた宅地建物取引士が、その区域内で事務を行うときは、その事務について報告を求めることができる。",
      ],
      correct: true,
      reasons: [
        { text: "区域内で事務を行う取引士が対象だから", correct: true },
        { text: "登録した知事に限られるから", correct: false },
        { text: "大臣の指示が必要だから", correct: false },
      ],
      explanation:
        "区域内で事務を行えば、他県登録でも対象です。根拠: 72条3項",
    },
    {
      segments: [
        "国土交通大臣は、すべての宅地建物取引業者に対して、適正な運営の確保のため必要な指導、助言及び勧告をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "大臣は全業者を対象にできるから", correct: true },
        { text: "知事免許の業者には及ばないから", correct: false },
        { text: "指導は知事だけの権限だから", correct: false },
      ],
      explanation:
        "大臣の指導権限は、全ての業者が対象です。根拠: 71条",
    },
    {
      segments: [
        "立入検査をする職員は、身分を示す証明書を携帯していれば、",
        "関係人の請求があっても、これを提示する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "請求があれば提示しなければならないから", correct: true },
        { text: "提示は任意だから", correct: false },
        { text: "令状があれば足りるから", correct: false },
      ],
      explanation:
        "関係人が求めれば、証明書を見せます。根拠: 72条4項",
    },
  ],
};
