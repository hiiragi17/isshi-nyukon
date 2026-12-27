import type { Question } from "@/types";

/** q276 抵当権の効力の範囲と利息・代価弁済(○3つ) */
export const teitoukenKouryoku: Question = {
  id: "q276",
  topicId: "q276",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #886)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2026-12-27 にかけて2回突き合わせた。verified: true にすることを伝えたうえでの hiiragi17 の「マージする」(別セッション経由。2026-12-27)を受けて verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q276",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "抵当権の効力",
  law: "民法370条・375条・378条",
  scenario: "Aは、Bからの借入れの担保として、自分の土地に抵当権を設定し、登記をした。次の記述を判定せよ。",
  lesson: [
    "抵当権は、抵当地の上の建物を除き、不動産に付け加わって一体となった物に及ぶ。設定のときの別段の定めなどがあれば別。",
    "利息などは、原則として満期となった最後の2年分だけ優先できる。それより前の分は、満期後に特別の登記をすれば、その登記の時から行使できる。",
    "所有権や地上権を買った人が、抵当権者の請求に応じて代価を払うと、抵当権はその人のために消える。",
  ],
  choices: [
    {
      segments: [
        "土地に設定した抵当権の効力は、",
        "その土地の上にある建物には及ばない。",
      ],
      correct: true,
      reasons: [
        {
          text: "抵当地の上の建物は、効力が及ぶ物から除かれているから",
          correct: true,
        },
        {
          text: "建物は、土地の一部として扱われるから",
          correct: false,
        },
        {
          text: "建物には、登記がある場合だけ及ばないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。土地と建物は別の不動産です(370条)。",
    },
    {
      segments: [
        "Bが利息を請求できる場合でも、特別の登記をしていないときは、",
        "抵当権を行使できる利息は、原則として満期となった最後の2年分である。",
      ],
      correct: true,
      reasons: [
        {
          text: "利息は、最後の2年分が原則だから",
          correct: true,
        },
        {
          text: "利息は、何年分でも抵当権で回収できるから",
          correct: false,
        },
        {
          text: "利息には、抵当権の効力が一切及ばないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。後の順位の人などを守るためです(375条1項)。",
    },
    {
      segments: [
        "Cが抵当地を買い、Bの請求に応じてBに代価を払ったときは、",
        "抵当権は、Cのために消滅する。",
      ],
      correct: true,
      reasons: [
        {
          text: "抵当権者の請求に応じて代価を払うと、抵当権が消えるから",
          correct: true,
        },
        {
          text: "抵当権は、債権の全額を払わないと絶対に消えないから",
          correct: false,
        },
        {
          text: "代価を払う相手は、Aでなければならないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。代価弁済の仕組みです(378条)。",
    },
    {
      segments: [
        "抵当権の設定の後に抵当地に付け加わって一体となった物には、",
        "設定行為に別段の定めなどがなくても、抵当権の効力は及ばない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "一体となった物には、原則として効力が及ぶから",
          correct: true,
        },
        {
          text: "効力が及ぶのは、設定の時にあった物だけだから",
          correct: false,
        },
        {
          text: "及ぶかどうかは、後から登記した順で決まるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。原則として効力が及びます(370条)。",
    },
  ],
};
