import type { Question } from "@/types";

/** q488 夫婦の財産(夫婦財産契約と費用の分担)(民法755条・756条・758条・760条)。Issue #1096 */
export const fuufuZaisan3: Question = {
  id: "q488",
  topicId: "q330",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q488 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "夫婦の財産(夫婦財産契約と費用の分担)",
  law: "民法755条・756条・758条・760条",
  scenario:
    "AとBの夫婦の財産関係について、次の記述を判定せよ。",
  lesson: [
    "夫婦財産契約。婚姻の届出前に別段の契約をしなければ法定財産制による(755条)。法定財産制と異なる契約は、届出までに登記しないと承継人や第三者に対抗できない(756条)。",
    "届出後と費用。夫婦の財産関係は、届出後は変更できない(758条1項)。婚姻費用は、資産、収入その他一切の事情を考慮して分担する(760条)。",
  ],
  choices: [
    {
      segments: [
        "AとBが法定財産制と異なる契約をしたときは、婚姻の届出までにその登記をしなければ、これを夫婦の承継人及び第三者に対抗することができない。",
      ],
      correct: true,
      reasons: [
        { text: "対抗するには、届出までの登記が必要だから", correct: true },
        { text: "契約は、登記がなくても誰にでも対抗できるから", correct: false },
        { text: "法定財産制と異なる契約は、できないから", correct: false },
      ],
      explanation:
        "その通り(756条)。",
    },
    {
      segments: [
        "AとBは、婚姻の届出をした後でも、",
        "合意をすれば、夫婦の財産関係をいつでも変更することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "届出後は、夫婦の財産関係を変更できないから", correct: true },
        { text: "夫婦の財産関係は、届出後にだけ契約できるから", correct: false },
        { text: "変更は、子の同意があればできるから", correct: false },
      ],
      explanation:
        "誤り。変更できません(758条1項)。",
    },
    {
      segments: [
        "AとBが婚姻の届出前に財産について別段の契約をしなかったときは、",
        "A・Bの財産は、すべて夫婦の共有となる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "契約がなければ、法定財産制によるから", correct: true },
        { text: "契約がなければ、財産は夫だけのものになるから", correct: false },
        { text: "契約がなければ、財産の帰属は裁判で決まるから", correct: false },
      ],
      explanation:
        "誤り。法定財産制によります(755条・762条)。",
    },
    {
      segments: [
        "婚姻から生ずる費用は、",
        "収入の有無にかかわらず、A・Bが常に等しい額を分担する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "資産や収入など一切の事情を考慮して分担するから", correct: true },
        { text: "費用は、収入の多い方が全額を負うから", correct: false },
        { text: "費用は、婚姻前の契約がなければ分担しないから", correct: false },
      ],
      explanation:
        "誤り。事情を考慮して分担します(760条)。",
    },
  ],
};
