import type { Question } from "@/types";

/** q359 弁済の費用・受取証書と受領権限(民法479条・485条〜487条)。Issue #848 */
export const bensai2: Question = {
  id: "q359",
  topicId: "q79",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「#992はtrueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q359 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版が試験の法令基準日(2026-04-01)時点で施行されている版である。",
  },
  category: "権利関係(民法)",
  topic: "弁済の費用・受取証書と受領権限",
  law: "民法479条・485条〜487条",
  scenario:
    "Bは、Aに対して借入金の返済をする。",
  lesson: [
    "受領権限と費用。受領権者らしい外観もない者への弁済は、債権者が利益を受けた限度でだけ有効(479条)。弁済の費用は、別段の意思表示がなければ債務者の負担。債権者が住所の移転などで費用を増やしたときは、増えた分は債権者の負担(485条)。",
    "書面。弁済をする者は、弁済と引換えに受取証書を請求できる。電磁的記録の提供を請求することもできるが、相手に不相当な負担を課すときは別(486条)。債権の証書がある場合、全部の弁済をした者は返還を請求できる(487条)。",
  ],
  choices: [
    {
      segments: [
        "Bが、受領権者でもその外観もないCに弁済した場合であっても、Aがこれによって利益を受けたときは、その限度で弁済の効力を有する。",
      ],
      correct: true,
      reasons: [
        { text: "債権者が利益を受けた限度では、弁済が有効になるから", correct: true },
        { text: "受領権限のない者への弁済は、どのような場合も無効だから", correct: false },
        { text: "Cに渡した全額が、当然に有効な弁済となるから", correct: false },
      ],
      explanation:
        "その通り。Aに届いた分だけ有効です(民法479条)。",
    },
    {
      segments: [
        "弁済の費用について別段の意思表示がないときは、その費用はBの負担となるが、Aが住所を移転したことによって費用が増加したときは、その増加額はAの負担となる。",
      ],
      correct: true,
      reasons: [
        { text: "費用は原則債務者の負担で、債権者が増やした分は債権者の負担だから", correct: true },
        { text: "費用は、常に債権者の負担だから", correct: false },
        { text: "債権者が引っ越して増えた分も、債務者の負担だから", correct: false },
      ],
      explanation:
        "その通り。増えた分は、増やした債権者が負担します(民法485条)。",
    },
    {
      segments: [
        "Bは、返済をするにあたり、",
        "受取証書の交付を、返済を済ませた後でなければ請求することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "受取証書は、弁済と引換えに請求できるから", correct: true },
        { text: "受取証書は、債権者の好意で交付するものだから", correct: false },
        { text: "受取証書を請求できるのは、返済の1週間後からだから", correct: false },
      ],
      explanation:
        "誤り。返済と引換えに請求できます(民法486条1項)。",
    },
    {
      segments: [
        "借用証書がある場合、Bは、全部の弁済をしたときは、その証書の返還を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "全部の弁済をした者は、債権の証書の返還を請求できるから", correct: true },
        { text: "証書の返還は、一部でも弁済すれば請求できるから", correct: false },
        { text: "証書は、弁済後も債権者が保管すると定められているから", correct: false },
      ],
      explanation:
        "その通り。全部払ったら証書を返してもらえます(民法487条)。",
    },
  ],
};
