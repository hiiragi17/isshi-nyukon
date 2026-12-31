import type { Question } from "@/types";

/** q675 建築協定(建築基準法69条・70条・73条)。Issue #1302 */
export const kenchikuKyoutei4: Question = {
  id: "q675",
  topicId: "q285",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「いっしは続けて」(2026-12-31T22:56:49Z の発言。別セッションから、大晦日までと同じく verified: true にしてレビューを通してからマージ、照合は AI のみと記録して q670 以降を追加する、という依頼として送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q675 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000201_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "法令上の制限",
  topic: "建築協定",
  law: "建築基準法69条・70条・73条",
  scenario:
    "建築基準法の建築協定に関して判定せよ。",
  lesson: [
    "内容と締結。条例で定めた区域で、敷地・位置・構造・用途・形態・意匠・建築設備の基準を協定する(69条)。協定書に有効期間と違反の措置を定める(70条1項)。",
    "借地権の目的の土地があるときは、その土地の所有者以外の土地の所有者等の全員の合意で足りる(70条3項)。基準に合えば特定行政庁は認可しなければならない(73条1項)。",
  ],
  choices: [
    {
      segments: [
        "建築協定書には、建築協定区域や建築物に関する基準のほか、協定の有効期間及び協定違反があった場合の措置を定める。",
      ],
      correct: true,
      reasons: [
        { text: "有効期間と違反の措置は協定書の記載事項だから", correct: true },
        { text: "有効期間は法律で定まり協定書に書かないから", correct: false },
        { text: "違反の措置は定められないから", correct: false },
      ],
      explanation:
        "協定書には、有効期間と違反時の措置も定めます。根拠: 70条1項",
    },
    {
      segments: [
        "建築協定区域内に借地権の目的となっている土地がある場合、建築協定書には、",
        "借地権者と、その土地の所有者を含む全ての土地の所有者等の合意が必要である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "借地権の目的の土地の所有者の合意はなくてもよいから", correct: true },
        { text: "借地権者の合意は不要だから", correct: false },
        { text: "過半数の合意で足りるから", correct: false },
      ],
      explanation:
        "借地権の目的の土地の所有者を除く、全員の合意で足ります。根拠: 70条3項",
    },
    {
      segments: [
        "建築協定の認可の申請が法定の条件に該当するとき、",
        "特定行政庁は、その裁量で認可しないことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "条件に該当すれば認可しなければならないから", correct: true },
        { text: "市町村長の同意がなければ認可できないから", correct: false },
        { text: "認可の制度はなく届出だけだから", correct: false },
      ],
      explanation:
        "条件に合っていれば、特定行政庁は認可しなければなりません。根拠: 73条1項",
    },
    {
      segments: [
        "建築協定では、建築物の敷地、位置、構造、用途、形態又は意匠に関する基準を定めることはできるが、",
        "建築設備に関する基準を定めることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "建築設備の基準も協定の対象だから", correct: true },
        { text: "意匠の基準は定められないから", correct: false },
        { text: "協定は用途の制限に限られるから", correct: false },
      ],
      explanation:
        "建築設備の基準も、建築協定で定められます。根拠: 69条",
    },
  ],
};
