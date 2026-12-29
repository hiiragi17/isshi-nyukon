import type { Question } from "@/types";

/** q383 日常家事の連帯責任と特有財産(民法761条・762条)。Issue #848 */
export const fuufuZaisan2: Question = {
  id: "q383",
  topicId: "q330",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてレビュー通ったらマージして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q383 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "日常家事の連帯責任と特有財産",
  law: "民法761条・762条",
  scenario:
    "AとBは夫婦である(夫婦財産契約はしていないものとする)。",
  lesson: [
    "日常の家事の債務。夫婦の一方が日常の家事について第三者と取引したときは、もう一方も連帯して責任を負う。ただし、第三者に責任を負わないと予告したときは別(761条)。",
    "財産の帰属。結婚前から持つ財産と、結婚中に自分の名で得た財産は、その人の特有財産(単独で持つ財産)。どちらのものか分からない財産は、共有と推定する(762条)。",
  ],
  choices: [
    {
      segments: [
        "Bが、Cに対し、Aの日常の家事に関する債務について責任を負わない旨を予告していたときは、Bは、その債務について連帯責任を負わない。",
      ],
      correct: true,
      reasons: [
        { text: "第三者に予告していれば、責任を負わないから", correct: true },
        { text: "予告をしても、連帯責任は必ず負うから", correct: false },
        { text: "責任を免れるには、家庭裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "その通り。事前にCへ伝えておけば負いません(民法761条ただし書)。",
    },
    {
      segments: [
        "Aが日常の家事に関してした取引の債務について、Bは、",
        "自分が契約の当事者でないから、責任を負うことはない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "日常の家事の債務は、夫婦が連帯して責任を負うから", correct: true },
        { text: "Bが責任を負うのは、書面で保証したときだけだから", correct: false },
        { text: "日常の家事の債務は、誰も責任を負わないから", correct: false },
      ],
      explanation:
        "誤り。予告がなければ連帯して責任を負います(民法761条)。",
    },
    {
      segments: [
        "婚姻中にBが自己の名で得た財産は、",
        "AとBの共有財産となる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "自分の名で得た財産は、その人の特有財産になるから", correct: true },
        { text: "結婚中に得た財産は、すべて夫のものになるから", correct: false },
        { text: "結婚中に得た財産は、どちらのものにもならないから", correct: false },
      ],
      explanation:
        "誤り。Bの特有財産です(民法762条1項)。",
    },
    {
      segments: [
        "AとBのいずれに属するか明らかでない財産は、",
        "夫婦の一方の特有財産と推定される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "どちらのものか分からない財産は、共有と推定するから", correct: true },
        { text: "分からない財産は、収入の多い方のものになるから", correct: false },
        { text: "分からない財産は、国のものになるから", correct: false },
      ],
      explanation:
        "誤り。共有と推定されます(民法762条2項)。",
    },
  ],
};
