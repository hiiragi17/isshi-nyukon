import type { Question } from "@/types";

/** q840 適用の除外と特例(宅建業法78条2項)。Issue #1516 */
export const tekiyouJogai7: Question = {
  id: "q840",
  topicId: "q296",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q840 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "適用の除外と特例",
  law: "宅建業法78条2項",
  scenario:
    "宅地建物取引業者相互間の宅地の売買に関して判定せよ。",
  lesson: [
    "業者どうしの取引では、自己の所有に属しない物件の制限(33条の2)と、自ら売主の制限(37条の2〜43条)は適用されない。重要事項の書面や47条の禁止は適用される(78条2項)。",
  ],
  choices: [
    {
      segments: [
        "業者どうしの売買でも、損害賠償の予定額と違約金の合計は、",
        "代金の額の10分の2を超える定めをしてはならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "38条の制限は業者間では適用されないから", correct: true },
        { text: "業者間では上限が10分の1になるから", correct: false },
        { text: "上限は手付金の額で決まるから", correct: false },
      ],
      explanation:
        "業者どうしなら、2割の制限はかかりません。根拠: 78条2項・38条",
    },
    {
      segments: [
        "業者どうしの売買でも、担保責任の通知期間を引渡しから1年とする特約は、",
        "買主に不利なので無効である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "40条の制限は業者間では適用されないから", correct: true },
        { text: "1年の特約は消費者にも有効だから", correct: false },
        { text: "特約は書面がないと無効だから", correct: false },
      ],
      explanation:
        "業者どうしなら、40条の制限はかからず、この特約も結べます。根拠: 78条2項・40条",
    },
    {
      segments: [
        "業者どうしの売買でも、売主は、工事の完了前の物件については、",
        "保全措置を講じた後でなければ、手付金等を受領してはならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "41条の保全措置は業者間では適用されないから", correct: true },
        { text: "保全措置は完成後の物件だけだから", correct: false },
        { text: "保全措置は買主が講じるから", correct: false },
      ],
      explanation:
        "業者どうしなら、手付金等の保全措置は要りません。根拠: 78条2項・41条",
    },
    {
      segments: [
        "業者どうしの売買でも、手付について信用の供与をすることにより契約の締結を誘引してはならない。",
      ],
      correct: true,
      reasons: [
        { text: "47条の禁止は業者間にも適用されるから", correct: true },
        { text: "業者間では手付の貸付けが自由だから", correct: false },
        { text: "47条は業者間に適用されないから", correct: false },
      ],
      explanation:
        "手付の貸付けなどで契約を誘う行為は、相手が業者でも禁止です。根拠: 47条3号・78条2項",
    },
  ],
};
