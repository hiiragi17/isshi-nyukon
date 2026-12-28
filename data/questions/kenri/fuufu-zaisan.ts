import type { Question } from "@/types";

/** q330 夫婦の財産(日常家事債務と特有財産。民法761条・762条)。Issue #848 */
export const fuufuZaisan: Question = {
  id: "q330",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「Trueにしてレビュー通過後にマージして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q330 参照",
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
  law: "民法761条・762条",
  scenario:
    "AとBは夫婦である(夫婦財産契約はしていないものとする)。",
  lesson: [
    "日常の家事の債務。夫婦の一方が日常の家事に関して第三者と法律行為をしたときは、他の一方も、生じた債務について連帯して責任を負う。ただし、第三者に責任を負わないと予告した場合は別(761条)。",
    "財産の帰属。婚姻前から有する財産と、婚姻中に自己の名で得た財産は、その人の特有財産(単独で持つ財産)。どちらのものか明らかでない財産は、夫婦の共有と推定する(762条)。",
  ],
  choices: [
    {
      segments: [
        "Aが日常の家事に関してCから食料品を掛けで購入した場合、Bは、Cに責任を負わない旨を予告していなければ、その代金債務について連帯して責任を負う。",
      ],
      correct: true,
      reasons: [
        { text: "日常の家事に関して生じた債務については、予告した場合を除き、他の一方も連帯して責任を負うから", correct: true },
        { text: "夫婦は別々の人格なので、他方の債務について責任を負うことはないから", correct: false },
        { text: "他の一方が責任を負うのは、書面で保証した場合に限られるから", correct: false },
      ],
      explanation:
        "その通り。日常の家事の買い物は、夫婦が連帯して支払う責任を負います(民法761条)。",
    },
    {
      segments: [
        "Aが婚姻前から所有していた土地は、婚姻後もAの特有財産である。",
      ],
      correct: true,
      reasons: [
        { text: "夫婦の一方が婚姻前から有する財産は、その特有財産とされるから", correct: true },
        { text: "婚姻すると、すべての財産は夫婦の共有になるから", correct: false },
        { text: "婚姻前の財産は、婚姻の届出から1年で共有になるから", correct: false },
      ],
      explanation:
        "その通り。婚姻前から持っている財産は、結婚しても本人だけのものです(民法762条1項)。",
    },
    {
      segments: [
        "婚姻中にAが自己の名で得た財産は、",
        "夫婦の共有に属するものと推定される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "婚姻中に自己の名で得た財産は、その者の特有財産とされるから", correct: true },
        { text: "婚姻中に得た財産は、名義にかかわらず常に共有となるから", correct: false },
        { text: "婚姻中に得た財産は、収入の多い方の特有財産となるから", correct: false },
      ],
      explanation:
        "誤り。自分の名で得た財産は、その人の特有財産です。共有と推定されるのは、どちらのものか明らかでない財産です(民法762条)。",
    },
    {
      segments: [
        "夫婦のいずれに属するか明らかでない財産は、その共有に属するものと推定される。",
      ],
      correct: true,
      reasons: [
        { text: "帰属が明らかでない財産は共有と推定すると定められているから", correct: true },
        { text: "帰属が明らかでない財産は、夫の特有財産と推定されるから", correct: false },
        { text: "帰属が明らかでない財産は、占有している者の特有財産とみなされるから", correct: false },
      ],
      explanation:
        "その通り。どちらのものか分からない財産は、共有と推定されます(民法762条2項)。",
    },
  ],
};
