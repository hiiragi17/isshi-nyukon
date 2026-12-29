import type { Question } from "@/types";

/** q384 占有者の果実と滅失の責任(民法189条・190条・191条)。Issue #848 */
export const senyuuKajitsu2: Question = {
  id: "q384",
  topicId: "q331",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてレビュー通ったらマージして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q384 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "占有者の果実と滅失の責任",
  law: "民法189条・190条・191条",
  scenario:
    "Aは、B所有の果樹のある甲土地を占有している。Aには、この土地を占有する権利がなかった。",
  lesson: [
    "果実。善意の占有者は果実を取得する。本権の訴えで敗訴したら、訴えを起こされた時から悪意とみなす(189条)。悪意の占有者は果実を返し、使い切った分や、過失で傷めた分、取り忘れた分の代金も払う。暴行・強迫・隠匿による占有者も同じ(190条)。",
    "滅失・損傷。占有者の責任で壊れたとき、悪意なら損害の全部を賠償する。善意なら現に利益を受けている限度でよいが、所有の意思がない占有者は善意でも全部(191条)。",
  ],
  choices: [
    {
      segments: [
        "Aが悪意の占有者である場合、Aは、収取を怠った果実の代価を償還する義務を負う。",
      ],
      correct: true,
      reasons: [
        { text: "悪意の占有者は、取り忘れた果実の代価も払うから", correct: true },
        { text: "悪意の占有者は、手元に残る果実だけ返せばよいから", correct: false },
        { text: "取らなかった果実は、誰にも損害がないから", correct: false },
      ],
      explanation:
        "その通り。取り忘れた分も償還します(民法190条1項)。",
    },
    {
      segments: [
        "Aが暴行によって占有をしている者である場合、Aは、果実を返還する義務を負う。",
      ],
      correct: true,
      reasons: [
        { text: "暴行による占有者にも、悪意の占有者の規定が使われるから", correct: true },
        { text: "暴行で占有した者は、善意なら果実を取得できるから", correct: false },
        { text: "果実の返還は、判決があった後だけでよいから", correct: false },
      ],
      explanation:
        "その通り。190条1項が準用されます(民法190条2項)。",
    },
    {
      segments: [
        "所有の意思のある善意のAの責めに帰すべき事由で甲土地の果樹が損傷した場合、Aは、その損傷によって現に利益を受けている限度で賠償すれば足りる。",
      ],
      correct: true,
      reasons: [
        { text: "所有の意思のある善意の占有者は、現に利益を受ける限度でよいから", correct: true },
        { text: "善意の占有者は、損傷の賠償を一切しなくてよいから", correct: false },
        { text: "占有者は、いつでも損害の全部を賠償するから", correct: false },
      ],
      explanation:
        "その通り。善意で自分の物と思っていた人は軽い責任です(民法191条)。",
    },
    {
      segments: [
        "Aが悪意の占有者で、Aの責めに帰すべき事由により果樹が滅失した場合、Aは、",
        "現に利益を受けている限度で賠償すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "悪意の占有者は、損害の全部を賠償するから", correct: true },
        { text: "悪意の占有者は、賠償の義務を負わないから", correct: false },
        { text: "賠償の額は、果実の代価が上限だから", correct: false },
      ],
      explanation:
        "誤り。悪意なら損害の全部です(民法191条)。",
    },
  ],
};
