import type { Question } from "@/types";

/** q688 住宅金融支援機構(独立行政法人住宅金融支援機構法13条)。Issue #1302 */
export const kikou4: Question = {
  id: "q688",
  topicId: "q54",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q688 参照",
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
    "住宅金融支援機構の業務に関して判定せよ。",
  lesson: [
    "直接融資。災害予防、賃貸住宅、省エネ改良など、民間だけでは難しい分野は機構が貸し付ける(13条1項)。",
    "情報提供・相談。住宅の建設等をする者への資金調達や設計・建設の情報提供、相談などの援助も業務(13条1項4号)。",
  ],
  choices: [
    {
      segments: [
        "機構は、災害予防代替建築物の建設又は購入に必要な資金の貸付けを業務としている。",
      ],
      correct: true,
      reasons: [
        { text: "災害予防の建物の資金も貸し付けるから", correct: true },
        { text: "災害予防は業務に含まれないから", correct: false },
        { text: "保証だけを行うから", correct: false },
      ],
      explanation:
        "災害を防ぐための建替えの資金も、機構が貸し付けます。根拠: 13条1項6号",
    },
    {
      segments: [
        "機構は、子どもを育成する家庭や高齢者の家庭に適した良好な居住性能及び居住環境を有する賃貸住宅の建設に必要な資金の貸付けを業務としている。",
      ],
      correct: true,
      reasons: [
        { text: "子育て世帯・高齢者向けの賃貸住宅の建設資金も貸し付けるから", correct: true },
        { text: "賃貸住宅は対象外だから", correct: false },
        { text: "持ち家の建設資金だけだから", correct: false },
      ],
      explanation:
        "子育て世帯や高齢者向けの賃貸住宅の建設資金も貸し付けます。根拠: 13条1項9号",
    },
    {
      segments: [
        "機構は、住宅のエネルギー消費性能の向上を主たる目的とする住宅の改良に必要な資金の貸付けを業務としている。",
      ],
      correct: true,
      reasons: [
        { text: "省エネ性能を高める改良の資金も貸し付けるから", correct: true },
        { text: "改良の資金は貸さないから", correct: false },
        { text: "省エネ改良は国の直轄事業だから", correct: false },
      ],
      explanation:
        "省エネ性能を高める改良の資金も、機構が貸し付けます。根拠: 13条1項11号",
    },
    {
      segments: [
        "機構は、住宅の建設をしようとする者に対する、",
        "資金の調達や住宅の設計に関する情報の提供、相談などの援助は業務としていない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "情報の提供や相談の援助も業務だから", correct: true },
        { text: "相談は民間金融機関の専業だから", correct: false },
        { text: "情報提供は国土交通省だけが行うから", correct: false },
      ],
      explanation:
        "資金調達や設計の情報提供・相談も、機構の業務です。根拠: 13条1項4号",
    },
  ],
};
