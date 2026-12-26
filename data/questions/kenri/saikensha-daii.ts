import type { Question } from "@/types";

/** q270 債権者代位権の要件と行使(○3つ) */
export const saikenshaDaii: Question = {
  id: "q270",
  topicId: "q270",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #879)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「True にして」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q270",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "債権者代位権",
  law: "民法423条・423条の2・423条の3・423条の5・423条の7",
  scenario: "Aは、Bに対して金銭債権を持っている。Bは、Cに対して金銭債権を持っている。次の記述を判定せよ。",
  lesson: [
    "債権者は、自分の債権を守るために必要があれば、債務者の権利を代わりに行使できる。",
    "期限が来る前は、保存行為を除いて行使できない。",
    "代位権を行使するとき、金銭の支払は、債権者が自分に直接するよう求められる。",
    "債権者が行使しても、債務者は自分で取り立てることができる。",
  ],
  choices: [
    {
      segments: [
        "Aは、自分の債権の期限が来る前は、保存行為を除き、",
        "BのCに対する権利を代わりに行使することができない。",
      ],
      correct: true,
      reasons: [
        {
          text: "期限前に認められるのは、保存行為だけだから",
          correct: true,
        },
        {
          text: "期限が来る前でも、どんな権利でも行使できるから",
          correct: false,
        },
        {
          text: "保存行為も、期限が来るまではできないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。時効の完成を防ぐような保存行為はできます(423条2項)。",
    },
    {
      segments: [
        "Aが代位権を行使できる場合に、BのCに対する権利が金銭の支払を目的とするとき、",
        "Aは、Cに対し、自分に支払うよう求めることができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "金銭の支払は、債権者への支払を求められるから",
          correct: true,
        },
        {
          text: "支払は、必ずBにさせなければならないから",
          correct: false,
        },
        {
          text: "直接の支払を求めるには、Cの同意が必要だから",
          correct: false,
        },
      ],
      explanation:
        "その通り。CがAに払うと、その権利は消えます(423条の3)。",
    },
    {
      segments: [
        "AがBの権利を代わりに行使した場合、",
        "Bは、その権利を自分で取り立てることができなくなる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "債権者が行使しても、債務者は取立てなどを妨げられないから",
          correct: true,
        },
        {
          text: "Bは、Aの同意があるときだけ取り立てられるから",
          correct: false,
        },
        {
          text: "Bの権利は、Aに当然に移るから",
          correct: false,
        },
      ],
      explanation:
        "誤り。Bは自分で取り立てられます(423条の5)。",
    },
    {
      segments: [
        "登記をしなければ対抗できない不動産を譲り受けた者は、",
        "譲渡人が第三者に対する登記請求権を行使しないときは、その権利を代わりに行使することができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "登記の請求権について、代位が認められているから",
          correct: true,
        },
        {
          text: "登記の請求権は、譲渡人だけのものだから",
          correct: false,
        },
        {
          text: "代位ができるのは、金銭債権だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り。譲り受けた者を守るための定めです(423条の7)。",
    },
  ],
};
