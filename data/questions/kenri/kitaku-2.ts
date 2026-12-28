import type { Question } from "@/types";

/** q347 寄託物の使用と返還(民法658条・663条・664条の2)。Issue #848 */
export const kitaku2: Question = {
  id: "q347",
  topicId: "q280",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「Trueにしてレビュー通ったらマージして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q347 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "寄託物の使用と返還",
  law: "民法658条・663条・664条の2",
  scenario:
    "Aは、Bに自己の荷物を寄託した。",
  lesson: [
    "使用と再寄託。受寄者は、寄託者の承諾がなければ寄託物を使えない。第三者に保管させるには、承諾か、やむを得ない事由が必要(658条)。",
    "返還と期間。返還時期の定めがなければ、受寄者はいつでも返せる。定めがあれば、やむを得ない事由がなければ期限前に返せない(663条)。一部滅失や損傷の賠償は、寄託者が返還を受けた時から1年以内に請求する(664条の2)。",
  ],
  choices: [
    {
      segments: [
        "Bは、Aの承諾を得なければ、寄託物を使用することができない。",
      ],
      correct: true,
      reasons: [
        { text: "受寄者は、寄託者の承諾を得なければ寄託物を使用できないから", correct: true },
        { text: "保管を引き受けた者は、自由に使用することができるから", correct: false },
        { text: "無報酬の受寄者に限り、承諾がなくても使用できるから", correct: false },
      ],
      explanation:
        "その通り。預かった物を勝手に使うことはできません(民法658条1項)。",
    },
    {
      segments: [
        "返還の時期を定めなかった場合、Bは、いつでも寄託物を返還することができる。",
      ],
      correct: true,
      reasons: [
        { text: "返還の時期の定めがないときは、受寄者はいつでも返還できるから", correct: true },
        { text: "返還できるのは、寄託者が請求した時に限られるから", correct: false },
        { text: "受寄者は、相当の期間が経過するまで返還できないから", correct: false },
      ],
      explanation:
        "その通り。期限がなければ、預かる側はいつでも返せます(民法663条1項)。",
    },
    {
      segments: [
        "返還の時期を定めた場合でも、Bは、",
        "やむを得ない事由がないのに、その期限前に返還をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "期限の定めがあるときは、やむを得ない事由がなければ期限前に返還できないから", correct: true },
        { text: "返還の時期の定めは、寄託者だけを拘束するから", correct: false },
        { text: "受寄者は、寄託者と同じく、いつでも返還できるから", correct: false },
      ],
      explanation:
        "誤り。預かる側は、原則として期限まで返せません(民法663条2項)。",
    },
    {
      segments: [
        "寄託物の損傷によって生じた損害の賠償は、Aが返還を受けた時から1年以内に請求しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "損傷による損害の賠償は、寄託者が返還を受けた時から1年以内に請求する必要があるから", correct: true },
        { text: "請求の期間は、返還を受けた時から5年とされているから", correct: false },
        { text: "損害の賠償には、期間の制限がまったくないから", correct: false },
      ],
      explanation:
        "その通り。返してもらってから1年以内に請求します(民法664条の2第1項)。",
    },
  ],
};
