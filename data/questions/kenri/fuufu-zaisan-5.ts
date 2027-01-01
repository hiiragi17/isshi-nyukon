import type { Question } from "@/types";

/** q736 夫婦の財産(民法755条・759条〜762条)。Issue #1408 */
export const fuufuZaisan5: Question = {
  id: "q736",
  topicId: "q330",
  addedAt: "2027-01-01",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-01 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「続けてください」(2027-01-01。q730 以降の20問を続けるかの問いへの返事)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q736 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "夫婦の財産",
  law: "民法755条・759条〜762条",
  scenario:
    "夫婦AとBの財産に関して判定せよ。",
  lesson: [
    "届出前に別段の契約をしなければ法定財産制になる(755条)。婚姻中に自己の名で得た財産は特有財産。帰属不明の財産は共有と推定(762条)。",
  ],
  choices: [
    {
      segments: [
        "Aが婚姻中に自己の名で得た給料は、Aの特有財産となる。",
      ],
      correct: true,
      reasons: [
        { text: "自己の名で得た財産は特有財産だから", correct: true },
        { text: "婚姻中の収入は共有になるから", correct: false },
        { text: "配偶者の協力があれば共有になるから", correct: false },
      ],
      explanation:
        "自分の名で得た財産は、その人の特有財産です。根拠: 762条1項",
    },
    {
      segments: [
        "AとBが法定財産制と異なる契約をする場合、",
        "婚姻の届出の後に締結してもよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "別段の契約は婚姻の届出前にするから", correct: true },
        { text: "いつでも合意で締結できるから", correct: false },
        { text: "登記をすれば届出後でもよいから", correct: false },
      ],
      explanation:
        "別段の契約は届出前にします。届出後は変えられません。根拠: 755条・758条1項",
    },
    {
      segments: [
        "Aが日常の家事に関して第三者と法律行為をしたとき、",
        "Bは、第三者に責任を負わない旨を予告していなくても、連帯責任を負わない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "予告がなければBも連帯責任を負うから", correct: true },
        { text: "契約した本人だけが責任を負うから", correct: false },
        { text: "Bの同意が必要だから", correct: false },
      ],
      explanation:
        "日常家事の債務は、予告がなければ夫婦で連帯して負います。根拠: 761条",
    },
    {
      segments: [
        "婚姻から生ずる費用は、",
        "AとBが、収入にかかわらず半分ずつ分担する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "資産や収入などを考慮して分担するから", correct: true },
        { text: "収入の多い方がすべて負担するから", correct: false },
        { text: "特有財産を持つ方が負担するから", correct: false },
      ],
      explanation:
        "資産、収入その他の事情を考慮して分担します。根拠: 760条",
    },
  ],
};
