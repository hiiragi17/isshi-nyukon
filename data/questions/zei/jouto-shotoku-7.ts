import type { Question } from "@/types";

/** q847 譲渡所得の特例(租税特別措置法33条の4・39条)。Issue #1516 */
export const joutoShotoku7: Question = {
  id: "q847",
  topicId: "q52",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。zei-verification.md q847 参照",
  },
  lawVersion: {
    revisionId: "332AC0000000026_20260401_508AC0000000012",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "税・その他",
  topic: "譲渡所得の特例",
  law: "租税特別措置法33条の4・39条",
  scenario:
    "個人が土地や建物を譲渡した場合の所得税の特例に関して判定せよ。",
  lesson: [
    "収用で代替資産の特例を使わないときは5,000万円控除。最初の申出から6月以内の譲渡で、最初の年の分に限る。相続財産を申告期限の翌日以後3年以内に譲渡すると相続税の一部を取得費に足せる(33条の4・39条)。",
  ],
  choices: [
    {
      segments: [
        "資産が収用交換等により譲渡され、代替資産の取得の特例の適用を受けない場合には、原則として、譲渡所得の金額から最高5,000万円を控除することができる。",
      ],
      correct: true,
      reasons: [
        { text: "収用交換等には5,000万円の特別控除があるから", correct: true },
        { text: "控除額は最高3,000万円だから", correct: false },
        { text: "収用では譲渡所得が全額非課税だから", correct: false },
      ],
      explanation:
        "収用などで譲渡し、代替の特例を使わないなら、最高5,000万円を控除できます。根拠: 33条の4第1項",
    },
    {
      segments: [
        "収用交換等の5,000万円特別控除は、公共事業施行者から最初に買取りの申出があった日から、",
        "1年を経過した日までに譲渡すれば、適用を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "期限は申出から6月を経過した日だから", correct: true },
        { text: "期限は申出から3月を経過した日だから", correct: false },
        { text: "譲渡の時期に期限はないから", correct: false },
      ],
      explanation:
        "原則として、最初の申出から6月を経過した日までに譲渡する必要があります。根拠: 33条の4第3項1号",
    },
    {
      segments: [
        "一の収用交換等に係る事業について、資産の譲渡が2年にわたって行われた場合には、",
        "それぞれの年の譲渡について、5,000万円特別控除の適用を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "最初の譲渡があった年の分にしか適用されないから", correct: true },
        { text: "どの年の分にも適用されないから", correct: false },
        { text: "最後の年の分にしか適用されないから", correct: false },
      ],
      explanation:
        "同じ事業で年をまたぐと、控除は最初の年の譲渡だけです。根拠: 33条の4第3項2号",
    },
    {
      segments: [
        "相続税額を取得費に加算する特例は、相続により取得した土地を、",
        "相続税の申告書の提出期限の翌日以後5年を経過する日までに譲渡した場合に適用される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "期間は申告期限の翌日以後3年だから", correct: true },
        { text: "期間は申告期限の翌日以後1年だから", correct: false },
        { text: "この特例に期間の制限はないから", correct: false },
      ],
      explanation:
        "申告期限の翌日以後3年を経過する日までの譲渡が対象です。根拠: 39条1項",
    },
  ],
};
