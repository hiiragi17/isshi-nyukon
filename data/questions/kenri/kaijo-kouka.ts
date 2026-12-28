import type { Question } from "@/types";

/** q328 解除の方法と効果(民法540条・544条・545条・548条)。Issue #848 */
export const kaijoKouka: Question = {
  id: "q328",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「Trueにして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q328 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "解除の方法と効果",
  law: "民法540条・544条・545条・548条",
  scenario:
    "Aは、BとCが共有する甲建物を、BとCから買う契約をした。その後、解除権が発生した。",
  lesson: [
    "解除の方法。解除は相手方への意思表示でする。撤回はできない(540条)。当事者の一方が数人あるときは、解除は全員から、又は全員に対してのみできる(544条1項)。",
    "解除の効果。各当事者は原状回復の義務を負う。第三者の権利は害せない(545条1項)。金銭を返すときは受領の時から利息を付ける(2項)。解除しても損害賠償は請求できる(4項)。解除権者が故意・過失で目的物を著しく損傷するなどすると解除権は消滅する。ただし、解除権があることを知らなかったときは別(548条)。",
  ],
  choices: [
    {
      segments: [
        "Aが解除をする場合、",
        "Bに対して解除の意思表示をすれば、Cに対しても解除の効力が生じる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "当事者の一方が数人あるときは、解除はその全員に対してのみすることができるから", correct: true },
        { text: "共有者の一人に対する解除は、他の共有者にも当然に効力が及ぶから", correct: false },
        { text: "解除は、持分の過半数を持つ者に対してすれば足りるから", correct: false },
      ],
      explanation:
        "誤り。売主がBとCの2人なら、解除は2人全員に対してしなければなりません(民法544条1項)。",
    },
    {
      segments: [
        "Aは、解除の意思表示をした後でも、",
        "BとCが原状回復を始めるまでは、その意思表示を撤回することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "解除の意思表示は撤回することができないと定められているから", correct: true },
        { text: "解除の意思表示は、到達から1週間以内であれば撤回できるから", correct: false },
        { text: "解除の意思表示は、相手方が原状回復をするまで効力を生じないから", correct: false },
      ],
      explanation:
        "誤り。解除の意思表示は撤回できません(民法540条2項)。",
    },
    {
      segments: [
        "解除により、BとCがAに代金を返還するときは、その受領の時から利息を付さなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "解除の原状回復で金銭を返還するときは、受領の時から利息を付さなければならないから", correct: true },
        { text: "利息は、解除の意思表示をした時から付ければ足りるから", correct: false },
        { text: "解除では、代金の元本を返せば足り、利息は不要だから", correct: false },
      ],
      explanation:
        "その通り。返すお金には、受け取った時からの利息を付けます(民法545条2項)。",
    },
    {
      segments: [
        "Aが解除をした場合、",
        "BとCの債務不履行によってAに損害が生じていても、Aは、その損害の賠償を請求することはできなくなる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "解除権の行使は、損害賠償の請求を妨げないと定められているから", correct: true },
        { text: "解除をすると契約が初めからなかったことになり、損害賠償の根拠もなくなるから", correct: false },
        { text: "損害賠償を請求できるのは、解除をしなかった場合に限られるから", correct: false },
      ],
      explanation:
        "誤り。解除をしても、損害を受けたAは損害賠償を請求できます(民法545条4項)。",
    },
  ],
};
