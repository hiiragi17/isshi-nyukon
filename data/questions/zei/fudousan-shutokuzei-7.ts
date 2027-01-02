import type { Question } from "@/types";

/** q806 不動産取得税(地方税法73条の14)。Issue #1408 */
export const fudousanShutokuzei7: Question = {
  id: "q806",
  topicId: "q27",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q806 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000226_20260401_508AC0000000002",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "不動産取得税",
  law: "地方税法73条の14",
  scenario:
    "住宅の取得に係る不動産取得税の課税標準の特例に関して判定せよ。取得する住宅は、政令で定める要件を満たし、認定長期優良住宅ではないものとする。",
  lesson: [
    "新築住宅は、1戸について1,200万円を価格から控除する(73条の14第1項)。個人が自己の居住用に耐震基準適合既存住宅を取得した場合は、その住宅が新築された当時の控除額を控除する(同条3項)。",
  ],
  choices: [
    {
      segments: [
        "新築住宅を建築した場合、不動産取得税の課税標準の算定では、1戸につき1,200万円が価格から控除される。",
      ],
      correct: true,
      reasons: [
        { text: "新築住宅の控除額は1,200万円だから", correct: true },
        { text: "控除額は1,500万円だから", correct: false },
        { text: "控除されるのは税額だから", correct: false },
      ],
      explanation:
        "新築住宅は、1戸につき1,200万円を価格から引きます。根拠: 73条の14第1項",
    },
    {
      segments: [
        "まだ人の居住の用に供されたことのない新築住宅を購入した場合も、政令の要件を満たせば、1,200万円の控除の対象となる。",
      ],
      correct: true,
      reasons: [
        { text: "建築には未使用の新築住宅の購入が含まれるから", correct: true },
        { text: "建築した者だけが対象だから", correct: false },
        { text: "購入の場合は600万円だから", correct: false },
      ],
      explanation:
        "「建築」には、未使用の新築住宅の購入も含まれます。根拠: 73条の14第1項",
    },
    {
      segments: [
        "個人が自己の居住の用に供する耐震基準適合既存住宅を取得した場合、その住宅が新築された時に施行されていた規定による額が、1戸につき価格から控除される。",
      ],
      correct: true,
      reasons: [
        { text: "控除額はその住宅が新築された当時の控除額だから", correct: true },
        { text: "新築時期にかかわらず1,200万円だから", correct: false },
        { text: "既存住宅には控除がないから", correct: false },
      ],
      explanation:
        "中古の控除額は、その住宅が新築されたときの額です。根拠: 73条の14第3項",
    },
    {
      segments: [
        "法人が耐震基準適合既存住宅を取得した場合にも、",
        "73条の14第3項の既存住宅の控除が適用される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "既存住宅の特例は個人の自己居住用に限られるから", correct: true },
        { text: "法人は価格の2分の1が控除されるから", correct: false },
        { text: "法人は宅建業者なら必ず適用されるから", correct: false },
      ],
      explanation:
        "中古住宅の控除は、個人が自分で住むために取得した場合に限ります。根拠: 73条の14第3項",
    },
  ],
};
