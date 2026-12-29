import type { Question } from "@/types";

/** q367 占有の訴えの種類と本権の訴え(民法198条・199条・202条)。Issue #848 */
export const senyuuUttae2: Question = {
  id: "q367",
  topicId: "q209",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「Trueにしてレビュー問題なければマージして次」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q367 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "占有の訴えの種類と本権の訴え",
  law: "民法198条・199条・202条",
  scenario:
    "物を占有している者が、占有を妨げられる場面を考える。",
  lesson: [
    "3つの訴え。妨害されたら占有保持の訴えで、妨害の停止と損害賠償を請求する(198条)。妨害のおそれがあるときは占有保全の訴えで、予防か損害賠償の担保を請求する(199条)。奪われたときは占有回収の訴え(200条)。",
    "本権との関係。占有の訴えと本権の訴えは、互いに妨げない。占有の訴えは、本権に関する理由で裁判できない(202条)。",
  ],
  choices: [
    {
      segments: [
        "占有者は、占有を妨害されるおそれがあるだけで、",
        "まだ妨害を受けていないときは、占有の訴えを提起することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "妨害のおそれがあるときは、占有保全の訴えを提起できるから", correct: true },
        { text: "訴えを起こせるのは、物を奪われた後に限られるから", correct: false },
        { text: "おそれの段階では、本権の訴えしか起こせないから", correct: false },
      ],
      explanation:
        "誤り。おそれの段階でも占有保全の訴えができます(民法199条)。",
    },
    {
      segments: [
        "占有の訴えについて、裁判所は、",
        "相手方に所有権があることを理由として、裁判をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "占有の訴えは、本権に関する理由で裁判できないから", correct: true },
        { text: "所有権がある者には、そもそも占有の訴えを起こせないから", correct: false },
        { text: "本権の理由で裁判できるのは、占有回収の訴えだけだから", correct: false },
      ],
      explanation:
        "誤り。占有の訴えは、本権の理由では判断しません(民法202条2項)。",
    },
    {
      segments: [
        "占有者がその占有を妨害されたときは、占有保持の訴えにより、妨害の停止及び損害の賠償を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "占有保持の訴えで、妨害の停止と損害賠償を請求できるから", correct: true },
        { text: "請求できるのは妨害の停止だけで、損害賠償は含まれないから", correct: false },
        { text: "妨害されたときに使うのは、占有回収の訴えだから", correct: false },
      ],
      explanation:
        "その通り。停止と賠償の両方を請求できます(民法198条)。",
    },
    {
      segments: [
        "占有者が占有の訴えを提起した場合、",
        "同じ物について、本権の訴えを提起することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "占有の訴えは、本権の訴えを妨げないから", correct: true },
        { text: "どちらか一方を選ぶと、他方は失われるから", correct: false },
        { text: "本権の訴えは、占有の訴えに負けた後に限り起こせるから", correct: false },
      ],
      explanation:
        "誤り。2つの訴えは別々に起こせます(民法202条1項)。",
    },
  ],
};
