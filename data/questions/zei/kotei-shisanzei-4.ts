import type { Question } from "@/types";

/** q684 固定資産税(地方税法343条・348条・364条)。Issue #1302 */
export const koteiShisanzei4: Question = {
  id: "q684",
  topicId: "q28",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q684 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000226_20260401_508AC0000000002",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "固定資産税",
  law: "地方税法343条・348条・364条",
  scenario:
    "固定資産税に関して判定せよ。",
  lesson: [
    "納税義務者は原則所有者。質権や100年超の地上権の目的の土地は、質権者・地上権者に課する(343条1項)。国や都道府県などには課税できない(348条1項)。",
    "徴収は普通徴収。納税通知書などは納期限の10日前までに交付する。都市計画税は併せて徴収できる(364条)。",
  ],
  choices: [
    {
      segments: [
        "質権の目的である土地については、固定資産税は質権者に課される。",
      ],
      correct: true,
      reasons: [
        { text: "質権の目的の土地は質権者が納税義務者だから", correct: true },
        { text: "所有者に課されるから", correct: false },
        { text: "所有者と質権者が半分ずつだから", correct: false },
      ],
      explanation:
        "質権の目的の土地は、質権者に課税します。根拠: 343条1項",
    },
    {
      segments: [
        "市町村は、国及び都道府県に対しては、固定資産税を課することができない。",
      ],
      correct: true,
      reasons: [
        { text: "国や都道府県は非課税だから", correct: true },
        { text: "国には課税できるから", correct: false },
        { text: "都道府県にだけ課税できるから", correct: false },
      ],
      explanation:
        "国や都道府県などには、固定資産税を課せません。根拠: 348条1項",
    },
    {
      segments: [
        "固定資産税の納税通知書は、遅くとも、納期限前10日までに納税者に交付しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "納期限前10日までに交付するから", correct: true },
        { text: "納期限の前日までに交付すればよいから", correct: false },
        { text: "30日前までに交付するから", correct: false },
      ],
      explanation:
        "納税通知書は、納期限の10日前までに交付します。根拠: 364条9項",
    },
    {
      segments: [
        "固定資産税を賦課し、徴収する場合、市町村は、",
        "都市計画税を併せて賦課し、徴収することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "都市計画税を併せて賦課徴収できるから", correct: true },
        { text: "都市計画税は国税だから", correct: false },
        { text: "都市計画税は都道府県が徴収するから", correct: false },
      ],
      explanation:
        "都市計画税は、固定資産税と一緒に賦課徴収できます。根拠: 364条10項",
    },
  ],
};
