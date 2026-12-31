import type { Question } from "@/types";

/** q680 登録免許税(登録免許税法10条・租税特別措置法72条の2・75条)。Issue #1302 */
export const tourokuMenkyozei3: Question = {
  id: "q680",
  topicId: "q51",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q680 参照",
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
  law: "登録免許税法10条・租税特別措置法72条の2・75条",
  scenario:
    "登録免許税に関して判定せよ。",
  lesson: [
    "課税標準は登記の時の不動産の価額。所有権以外の権利などがあっても、ないものとした価額による(10条1項)。持分の取得は持分割合を掛ける(10条2項)。",
    "住宅の軽減。新築の保存登記は1,000分の1.5、住宅取得資金の抵当権設定登記は1,000分の1。いずれも原則1年以内の登記が条件(72条の2・75条)。",
  ],
  choices: [
    {
      segments: [
        "不動産の所有権の持分の取得の登記の課税標準は、不動産の価額に持分の割合を乗じて計算した金額である。",
      ],
      correct: true,
      reasons: [
        { text: "持分は価額に持分割合を乗じて計算するから", correct: true },
        { text: "持分でも不動産全体の価額で課税するから", correct: false },
        { text: "持分の登記には課税されないから", correct: false },
      ],
      explanation:
        "持分の登記は、価額に持分の割合を掛けて課税します。根拠: 10条2項",
    },
    {
      segments: [
        "個人が住宅用家屋を新築して自分の居住の用に供し、新築後1年以内に受ける所有権の保存の登記の税率は、1,000分の1.5に軽減される。",
      ],
      correct: true,
      reasons: [
        { text: "新築の保存登記は1年以内なら1,000分の1.5だから", correct: true },
        { text: "軽減は法人にも適用されるから", correct: false },
        { text: "税率は1,000分の15だから", correct: false },
      ],
      explanation:
        "新築住宅の保存登記は、1年以内なら1,000分の1.5です。根拠: 租税特別措置法72条の2",
    },
    {
      segments: [
        "住宅用家屋の新築等の資金の貸付けに係る債権を担保するための抵当権の設定の登記で、一定の期間内に受けるものの税率は、1,000分の1に軽減される。",
      ],
      correct: true,
      reasons: [
        { text: "住宅資金の抵当権設定登記は1,000分の1だから", correct: true },
        { text: "軽減されるのは所有権の登記だけだから", correct: false },
        { text: "税率は1,000分の4のままだから", correct: false },
      ],
      explanation:
        "住宅取得資金の抵当権設定登記は、1,000分の1になります。根拠: 租税特別措置法75条",
    },
    {
      segments: [
        "不動産の登記の課税標準となる価額は、",
        "不動産に所有権以外の権利があるときは、その権利を差し引いた後の価額である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "権利がないものとした場合の価額によるから", correct: true },
        { text: "権利者の数で割った価額だから", correct: false },
        { text: "取得した時の売買代金だから", correct: false },
      ],
      explanation:
        "抵当権などの負担があっても、ないものとした価額で計算します。根拠: 10条1項",
    },
  ],
};
