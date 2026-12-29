import type { Question } from "@/types";

/** q382 解除権の消滅と原状回復(民法544条2項・545条1項・547条・548条)。Issue #848 */
export const kaijoKouka2: Question = {
  id: "q382",
  topicId: "q328",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてレビュー通ったらマージして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q382 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "解除権の消滅と原状回復",
  law: "民法544条2項・545条1項・547条・548条",
  scenario:
    "Aは、BとCが共有する甲建物を、BとCから買う契約をした。その後、解除権が発生した。解除権の行使期間の定めはない。",
  lesson: [
    "解除権の消滅。期間の定めがないときは、相手は相当の期間を定めて、解除するかを確答するよう催告できる。期間内に解除の通知がなければ、解除権は消える(547条)。解除権を持つ人が故意や過失で目的物を著しく傷つけるなどすると消える。ただし、解除権があると知らなかったときは別(548条)。",
    "数人の場合と効果。解除権が当事者の1人で消えると、他の人の分も消える(544条2項)。解除すると原状回復の義務が生じるが、第三者の権利は害せない(545条1項。判例上、第三者は登記が必要)。",
  ],
  choices: [
    {
      segments: [
        "BとCは、Aに対し、相当の期間を定めて、解除をするかどうかを確答すべき旨の催告をし、その期間内に解除の通知を受けないときは、解除権は消滅する。",
      ],
      correct: true,
      reasons: [
        { text: "期間の定めのない解除権は、催告して返事がなければ消えるから", correct: true },
        { text: "催告をしても、解除権は消えることがないから", correct: false },
        { text: "返事がないときは、解除したものとみなすから", correct: false },
      ],
      explanation:
        "その通り。相手は催告で状態を確定できます(民法547条)。",
    },
    {
      segments: [
        "Aが、解除権があることを知りながら、過失によって甲建物を著しく損傷しても、",
        "Aの解除権は消滅しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "解除権者の過失で著しく損傷すれば、解除権は消えるから", correct: true },
        { text: "故意の場合だけ、解除権が消えるから", correct: false },
        { text: "目的物を傷つけると、解除権が2倍の期間に延びるから", correct: false },
      ],
      explanation:
        "誤り。過失でも消えます(民法548条)。",
    },
    {
      segments: [
        "当事者の一方が数人ある場合において、解除権が当事者のうちの一人について消滅したときは、他の者についても消滅する。",
      ],
      correct: true,
      reasons: [
        { text: "1人について消えれば、他の人の分も消えるから", correct: true },
        { text: "1人の解除権が消えても、他の人には影響しないから", correct: false },
        { text: "残った人の解除権は、2倍に強くなるから", correct: false },
      ],
      explanation:
        "その通り。解除権は全員まとめて扱います(民法544条2項)。",
    },
    {
      segments: [
        "Aが解除をした場合でも、解除の前に甲建物について権利を取得し、登記を備えた第三者の権利を害することはできない。",
      ],
      correct: true,
      reasons: [
        { text: "登記を備えた解除前の第三者の権利は、害せないから", correct: true },
        { text: "解除をすると、第三者の権利もすべて消えるから", correct: false },
        { text: "解除をしても、原状回復の義務は生じないから", correct: false },
      ],
      explanation:
        "その通り。第三者の権利は害せません(民法545条1項ただし書)。判例上、第三者には登記が必要です。",
    },
  ],
};
