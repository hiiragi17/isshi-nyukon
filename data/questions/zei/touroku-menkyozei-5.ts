import type { Question } from "@/types";

/** q722 登録免許税(登録免許税法10条・19条、租税特別措置法73条)。Issue #1302 */
export const tourokuMenkyozei5: Question = {
  id: "q722",
  topicId: "q51",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q722 参照",
  },
  lawVersion: {
    revisionId: "342AC0000000035_20260401_507AC0000000052",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。revisionId は登録免許税法の版。租税特別措置法の版は 332AC0000000026_20260401_508AC0000000012。",
  },
  category: "税・その他",
  topic: "登録免許税",
  law: "登録免許税法10条・19条、租税特別措置法73条",
  scenario:
    "登録免許税に関して判定せよ。",
  lesson: [
    "課税標準は登記の時の不動産の価額。抵当権などの権利があっても、ないものとした価額(10条1項)。",
    "税額が1000円に満たないときは1000円(19条)。",
  ],
  choices: [
    {
      segments: [
        "登録免許税の税率を適用して計算した金額が1000円に満たない場合、登録免許税の額は1000円となる。",
      ],
      correct: true,
      reasons: [
        { text: "最低の税額は1000円だから", correct: true },
        { text: "1000円未満は課税されないから", correct: false },
        { text: "計算した額をそのまま納めるから", correct: false },
      ],
      explanation:
        "計算額が1000円未満なら、1000円です。根拠: 登録免許税法19条",
    },
    {
      segments: [
        "抵当権が設定されている土地の所有権の移転の登記の課税標準は、",
        "土地の価額から抵当権の被担保債権の額を控除した額である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "権利がないものとした価額だから", correct: true },
        { text: "売買代金から債務を引くから", correct: false },
        { text: "被担保債権の額が課税標準だから", correct: false },
      ],
      explanation:
        "抵当権などがあっても、ないものとした価額が課税標準です。根拠: 登録免許税法10条1項",
    },
    {
      segments: [
        "土地の所有権の持分を取得する登記の課税標準は、",
        "持分の割合にかかわらず、土地全体の価額である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "価額に持分の割合を乗じるから", correct: true },
        { text: "持分の登記は定額だから", correct: false },
        { text: "半分の価額で計算するから", correct: false },
      ],
      explanation:
        "価額に持分の割合を掛けた金額が課税標準です。根拠: 登録免許税法10条2項",
    },
    {
      segments: [
        "個人が住宅用家屋を取得して住んだ場合の移転登記の税率の軽減は、原則として、",
        "取得後3年以内に登記を受ければ適用される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "取得後1年以内の登記が条件だから", correct: true },
        { text: "取得後2年以内の登記が条件だから", correct: false },
        { text: "登記の時期は問わないから", correct: false },
      ],
      explanation:
        "原則として、取得後1年以内に登記を受けることが条件です。根拠: 租税特別措置法73条",
    },
  ],
};
