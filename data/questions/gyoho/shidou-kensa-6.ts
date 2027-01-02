import type { Question } from "@/types";

/** q802 指導・報告・立入検査(宅建業法71条・72条)。Issue #1408 */
export const shidouKensa6: Question = {
  id: "q802",
  topicId: "q295",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q802 参照",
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
    "宅地建物取引業者などに対する指導、報告の徴収及び立入検査に関して判定せよ。",
  lesson: [
    "指導・助言・勧告は、国土交通大臣はすべての業者に、知事はその都道府県で営む業者にできる(71条)。報告の要求と立入検査も同じ範囲の「営むすべての者」が対象(72条1項)。宅建士には報告を求めることができる(72条3項)。",
  ],
  choices: [
    {
      segments: [
        "都道府県知事は、当該都道府県の区域内で宅地建物取引業を営む国土交通大臣免許の業者に対しても、必要な指導をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "指導は区域内で営む業者すべてが対象だから", correct: true },
        { text: "大臣免許の業者には大臣しか指導できないから", correct: false },
        { text: "指導は免許を与えた知事に限るから", correct: false },
      ],
      explanation:
        "知事は、管内で営業する業者なら、大臣免許でも指導できます。根拠: 71条",
    },
    {
      segments: [
        "立入検査をする職員は、身分を示す証明書を携帯し、関係人の請求があったときは提示しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "立入検査の職員は証明書の提示義務があるから", correct: true },
        { text: "提示は裁判所の令状がある場合に限るから", correct: false },
        { text: "証明書の携帯は任意だから", correct: false },
      ],
      explanation:
        "検査する職員は身分証を持ち、求められたら見せます。根拠: 72条4項",
    },
    {
      segments: [
        "立入検査の権限は、",
        "犯罪捜査のために認められたものと解することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "犯罪捜査のために認められたものと解してはならないから", correct: true },
        { text: "警察官の立会いがあれば捜査になるから", correct: false },
        { text: "検査は業者の同意がなければできないから", correct: false },
      ],
      explanation:
        "立入検査は、犯罪捜査のための権限ではありません。根拠: 72条5項",
    },
    {
      segments: [
        "国土交通大臣は、すべての宅地建物取引士に対して、その事務の適正な遂行を確保するため必要があると認めるときは、報告を求めることができる。",
      ],
      correct: true,
      reasons: [
        { text: "大臣はすべての宅建士に報告を求められるから", correct: true },
        { text: "報告を求められるのは登録した知事だけだから", correct: false },
        { text: "宅建士への報告要求はできないから", correct: false },
      ],
      explanation:
        "大臣は、どの宅建士にも事務の報告を求められます。根拠: 72条3項",
    },
  ],
};
