import type { Question } from "@/types";

/** q281 付合・加工による所有権の帰属と償金(○3つ) */
export const tenpu: Question = {
  id: "q281",
  topicId: "q281",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #892)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「Trueにしてレビュー通ったらマージして」(別セッション経由)で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q281",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "付合と加工",
  law: "民法242条・243条・246条・248条",
  scenario: "所有者の違う物が一つになったり、他人の物に手を加えたりした場合について、次の記述を判定せよ。",
  lesson: [
    "不動産の所有者は、従として付合した物の所有権を取得する。ただし、権原で付けた他人の権利は妨げない。",
    "動産どうしが付合して、壊さないと分けられない(分けるのに費用がかかりすぎる)ときは、主たる動産の所有者のものになる。",
    "加工した物は、原則として材料の所有者のもの。工作で生じた価格が材料を著しく超えれば、加工者のもの。",
    "加工者が材料の一部を出したときは、その価格と工作の価格の合計が他人の材料を超えるときに限り、加工者のもの。",
    "これで損失を受けた人は、不当利得の規定に従って償金を請求できる。",
  ],
  choices: [
    {
      segments: [
        "不動産の所有者は、その不動産に従として付合した物の所有権を取得するが、",
        "権原によってその物を附属させた他人の権利は妨げられない。",
      ],
      correct: true,
      reasons: [
        {
          text: "原則は不動産の所有者のものになるが、権原で付けた人の権利は守られるから",
          correct: true,
        },
        {
          text: "権原があっても、付けた人の権利は必ず失われるから",
          correct: false,
        },
        {
          text: "付合した物は、常に付けた人のものになるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(242条)。",
    },
    {
      segments: [
        "所有者の違う動産が付合し、壊さなければ分けられなくなったときは、",
        "合成物の所有権は、主たる動産の所有者に帰属する。",
      ],
      correct: true,
      reasons: [
        {
          text: "分けられなくなった合成物は、主たる動産の所有者のものになるから",
          correct: true,
        },
        {
          text: "合成物は、先に所有権を得た人のものになるから",
          correct: false,
        },
        {
          text: "合成物は、国のものになるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(243条)。",
    },
    {
      segments: [
        "BがAの材料だけを使って工作を加えた場合、",
        "工作で生じた価格がわずかでも、加工物の所有権はBに帰属する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "加工物は原則として材料の所有者のもので、工作の価格が著しく超える場合が例外だから",
          correct: true,
        },
        {
          text: "加工物は、どんな場合も加工者のものになることがないから",
          correct: false,
        },
        {
          text: "加工物は、常にAとBの共有になるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。原則は材料の所有者Aのものです(246条1項)。",
    },
    {
      segments: [
        "付合や加工の規定が適用されて損失を受けた者は、",
        "不当利得の規定に従い、償金を請求することができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "所有権を失った損失は、償金で調整されるから",
          correct: true,
        },
        {
          text: "所有権を失った人は、何も請求できないから",
          correct: false,
        },
        {
          text: "償金の請求には、相手の故意が必要だから",
          correct: false,
        },
      ],
      explanation:
        "その通り(248条)。",
    },
  ],
};
