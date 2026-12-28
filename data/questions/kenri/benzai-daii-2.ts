import type { Question } from "@/types";

/** q351 弁済による代位の効果(民法501条〜504条)。Issue #848 */
export const benzaiDaii2: Question = {
  id: "q351",
  topicId: "q292",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「#986はtrueにしてレビュー通ったらマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q351 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "弁済による代位の効果",
  law: "民法501条〜504条",
  scenario:
    "Aは、Bに対して債権を持ち、担保を取っている。Cが、Bのために弁済をして、Aに代位した。",
  lesson: [
    "効果と範囲。代位者は、債権の効力と担保として債権者が持っていた権利を行使できる。ただし、自分が求償できる範囲内に限る(501条)。一部弁済のときは、債権者の同意を得て行使する。債権者は単独で行使できる(502条)。",
    "証書と担保。全部の弁済を受けた債権者は、証書と担保物を代位者に渡す(503条)。債権者が故意や過失で担保を失ったときは、正当な利益を有する代位権者は、その限度で責任を免れる。合理的な理由がある場合は別(504条)。",
  ],
  choices: [
    {
      segments: [
        "Cは、BにCが求償することのできる範囲を超える部分についても、",
        "Aの有していた権利を行使することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "代位者の権利の行使は、求償できる範囲内に限られるから", correct: true },
        { text: "代位すると、債権者の権利を全部取得して制限はないから", correct: false },
        { text: "求償の範囲は、担保権の実行には関係がないから", correct: false },
      ],
      explanation:
        "誤り。求償できる範囲までです(民法501条2項)。",
    },
    {
      segments: [
        "Aは、Cの代位弁済によって全部の弁済を受けたときは、債権に関する証書及び自己の占有する担保物をCに交付しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "全部の弁済を受けた債権者は、証書と担保物を代位者に交付する必要があるから", correct: true },
        { text: "証書と担保物は、債務者Bに返さなければならないから", correct: false },
        { text: "交付の義務は、Cが裁判で請求した場合にだけ生じるから", correct: false },
      ],
      explanation:
        "その通り。代位者が権利を使えるように引き渡します(民法503条1項)。",
    },
    {
      segments: [
        "Cの弁済が債権の一部についてのものである場合、",
        "Aは、Cの同意を得なければ、その権利を行使することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "一部代位の場合でも、債権者は単独で権利を行使できるから", correct: true },
        { text: "一部でも弁済を受けた債権者は、権利を失うから", correct: false },
        { text: "一部代位では、権利の行使に全員の同意が必要だから", correct: false },
      ],
      explanation:
        "誤り。債権者Aは、単独で行使できます(民法502条2項)。",
    },
    {
      segments: [
        "Cの弁済より前の場面で、Bの保証人Dがいるのに、Aが過失で担保を減少させ、そのことに合理的な理由がなくても、",
        "Dの責任は、軽くならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "担保の減少で償還を受けられなくなる限度で、代位権者は責任を免れるから", correct: true },
        { text: "担保の管理は、債権者の自由で、誰の責任にも影響しないから", correct: false },
        { text: "責任が軽くなるのは、債権者に故意がある場合に限られるから", correct: false },
      ],
      explanation:
        "誤り。故意でも過失でも、償還を受けられなくなる分は免れます(民法504条)。",
    },
  ],
};
