import type { Question } from "@/types";

/** q374 果実・抵当権の処分・消滅請求(民法371条・376条・379条・380条・382条)。Issue #848 */
export const teitoukenKouryoku2: Question = {
  id: "q374",
  topicId: "q276",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q374 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "果実・抵当権の処分・消滅請求",
  law: "民法371条・376条・379条・380条・382条",
  scenario:
    "Aは、Bからの借入れの担保として、自分の建物に抵当権を設定し、登記をした。",
  lesson: [
    "果実と処分。債務の不履行があったときは、抵当権は、その後の果実にも及ぶ(371条)。抵当権者は、同じ債務者の他の債権者のために、抵当権や順位を譲渡・放棄できる(376条1項)。",
    "抵当権消滅請求。第三取得者は請求できるが、競売の差押えの効力が出る前にする。主債務者・保証人とその承継人は請求できない(379条・380条・382条)。",
  ],
  choices: [
    {
      segments: [
        "被担保債権について不履行があったときは、抵当権の効力は、その後に生じた建物の果実に及ぶ。",
      ],
      correct: true,
      reasons: [
        { text: "不履行の後に生じた果実には、抵当権が及ぶから", correct: true },
        { text: "果実には、どんな場合も抵当権が及ばないから", correct: false },
        { text: "果実に及ぶのは、不履行の前に生じたものだけだから", correct: false },
      ],
      explanation:
        "その通り。不履行の後の賃料などに及びます(民法371条)。",
    },
    {
      segments: [
        "抵当不動産の第三取得者が抵当権消滅請求をするときは、抵当権の実行としての競売による差押えの効力が発生する前にしなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "消滅請求は、差押えの効力が生じる前にする必要があるから", correct: true },
        { text: "消滅請求は、競売で売れた後でもできるから", correct: false },
        { text: "消滅請求は、差押えの後にしかできないから", correct: false },
      ],
      explanation:
        "その通り。差押えの前が期限です(民法382条)。",
    },
    {
      segments: [
        "Aの保証人Cが建物を買い受けた場合、",
        "Cは、抵当権消滅請求をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "保証人は、抵当権消滅請求ができないから", correct: true },
        { text: "建物を買った人は、誰も消滅請求ができないから", correct: false },
        { text: "保証人は、登記をしなくても抵当権を消せるから", correct: false },
      ],
      explanation:
        "誤り。保証人は債務を負う側なので、請求できません(民法380条)。",
    },
    {
      segments: [
        "Bは、Aに対する他の債権者の利益のために、自分の抵当権の順位を譲渡することができる。",
      ],
      correct: true,
      reasons: [
        { text: "同じ債務者の他の債権者のために、順位を譲渡できるから", correct: true },
        { text: "抵当権の順位は、譲渡することも放棄することもできないから", correct: false },
        { text: "順位の譲渡には、裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "その通り。抵当権の処分の一つです(民法376条1項)。",
    },
  ],
};
