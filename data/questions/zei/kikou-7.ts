import type { Question } from "@/types";

/** q828 住宅金融支援機構(独立行政法人住宅金融支援機構法13条)。Issue #1408 */
export const kikou7: Question = {
  id: "q828",
  topicId: "q54",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「レビュー通ってるのならマージして次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q828 参照",
  },
  lawVersion: {
    revisionId: "417AC0000000082_20260401_507AC0000000047",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "住宅金融支援機構",
  law: "独立行政法人住宅金融支援機構法13条",
  scenario:
    "独立行政法人住宅金融支援機構の業務に関して判定せよ。",
  lesson: [
    "主な業務は、金融機関の住宅ローン債権の買取り(証券化支援)、融資保険、情報の提供・相談、災害復興などの直接融資、団体信用生命保険など(13条1項)。",
  ],
  choices: [
    {
      segments: [
        "機構は、地震に対する安全性の向上を主たる目的とする住宅の改良に必要な資金の貸付けを業務としている。",
      ],
      correct: true,
      reasons: [
        { text: "耐震改修の資金の貸付けは機構の業務だから", correct: true },
        { text: "直接の貸付けは一切しないから", correct: false },
        { text: "耐震改修は自治体だけの業務だから", correct: false },
      ],
      explanation:
        "耐震改修の資金は、機構の直接融資の対象です。根拠: 13条1項6号",
    },
    {
      segments: [
        "機構は、マンションの共用部分の改良に必要な資金について、",
        "貸付けを行うことはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "13条1項7号で貸付けの業務があるから", correct: true },
        { text: "管理組合は貸付けの対象外だから", correct: false },
        { text: "融資保険のみを行うから", correct: false },
      ],
      explanation:
        "マンション共用部分の改良資金の貸付けも、機構の業務です。根拠: 13条1項7号",
    },
    {
      segments: [
        "機構は、金融機関の住宅ローン債権の譲受けに当たって、",
        "住宅の建設や購入に付随する土地の取得などの資金を含めることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "付随する行為の資金も政令の定めで含まれるから", correct: true },
        { text: "土地の資金は常に除かれるから", correct: false },
        { text: "建設資金だけが対象だから", correct: false },
      ],
      explanation:
        "付随する行為の資金も、政令で定めるものは対象です。根拠: 13条1項1号",
    },
    {
      segments: [
        "機構は、住宅の建設等をしようとする者に対する情報の提供や相談の援助を、",
        "業務として行うことはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "情報提供や相談は機構の業務だから", correct: true },
        { text: "民間金融機関だけの業務だから", correct: false },
        { text: "有料の場合に限るから", correct: false },
      ],
      explanation:
        "情報の提供や相談の援助も、機構の業務です。根拠: 13条1項4号",
    },
  ],
};
