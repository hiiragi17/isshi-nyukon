import type { Question } from "@/types";

/** q601 指導・報告・立入検査(権限者と対象)(宅建業法71条・72条)。Issue #1196 */
export const shidouKensa4: Question = {
  id: "q601",
  topicId: "q295",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q601 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "指導・報告・立入検査(権限者と対象)",
  law: "宅建業法71条・72条",
  scenario:
    "国土交通大臣又は都道府県知事の指導、報告の徴収及び立入検査に関して、次の記述を判定せよ。",
  lesson: [
    "指導。大臣は全業者に、知事は区域内で営業する業者に、指導・助言・勧告ができる(71条)。",
    "報告と検査。大臣は宅建業を営むすべての者に、知事は区域内で営む者に、必要があれば報告を求め、立入検査ができる(72条1項)。",
  ],
  choices: [
    {
      segments: [
        "甲県知事は、国土交通大臣の免許を受けた宅建業者に対しても、甲県内で宅建業を営んでいれば、指導、助言及び勧告をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "区域内で営業する業者が対象だから", correct: true },
        { text: "大臣免許には知事の権限がないから", correct: false },
        { text: "甲県知事の免許業者に限るから", correct: false },
      ],
      explanation:
        "その通り(71条)。",
    },
    {
      segments: [
        "甲県知事は、甲県内で無免許で宅建業を営む者に対し、必要があると認めるときは、業務について報告を求めることができる。",
      ],
      correct: true,
      reasons: [
        { text: "72条1項の対象は宅建業を営む者だから", correct: true },
        { text: "免許を受けた業者に限るから", correct: false },
        { text: "無免許者には警察だけが対応するから", correct: false },
      ],
      explanation:
        "その通り(72条1項)。",
    },
    {
      segments: [
        "立入検査をする職員は、関係人の請求があったときは、身分を示す証明書を提示しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "請求があれば提示する義務があるから", correct: true },
        { text: "携帯すれば提示は不要だから", correct: false },
        { text: "検査の前に必ず郵送するから", correct: false },
      ],
      explanation:
        "その通り(72条4項)。",
    },
    {
      segments: [
        "甲県知事の立入検査の権限は、",
        "犯罪捜査のためにも行使することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "犯罪捜査のためと解してはならないから", correct: true },
        { text: "必要があれば捜査にも使えるから", correct: false },
        { text: "違反がある場合だけ使えるから", correct: false },
      ],
      explanation:
        "誤り。犯罪捜査のために認められたものと解してはなりません(72条5項)。",
    },
  ],
};
