import type { Question } from "@/types";

/** q305 二重譲渡と登記による対抗(○1つ) */
export const nijuuJouto3: Question = {
  id: "q305",
  topicId: "q1",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #921)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにしていい」で verified: true にした。背信的悪意者の扱い(肢1・肢4)は最判昭43.8.2 の判決原文を AI が取得して見比べた。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q305",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "二重譲渡",
  law: "民法177条",
  scenario: "Aは、自己所有の甲土地をBに売った後、同じ甲土地をCにも売った。次の記述を判定せよ。",
  lesson: [
    "不動産の物権の得喪と変更は、登記をしなければ第三者に対抗できない。",
    "二重譲渡の優劣は、原則として、契約の先後ではなく登記の先後で決まる。",
    "単に事情を知っていただけの買主は、登記を備えれば勝てる。",
    "信義に反する背信的悪意者は、登記がないことを主張できる第三者にあたらない(判例)。",
  ],
  choices: [
    {
      segments: [
        "Cが先に所有権移転登記を備えた場合、CがAB間の売買を知っていただけで背信的悪意者でないときは、",
        "Bは、Cに対して甲土地の所有権の取得を対抗することができない。",
      ],
      correct: true,
      reasons: [
        {
          text: "登記を備えた単なる悪意の買主には、登記のない買主は対抗できないから",
          correct: true,
        },
        {
          text: "悪意の買主は、登記があっても常に保護されないから",
          correct: false,
        },
        {
          text: "先に契約した買主が、常に優先されるから",
          correct: false,
        },
      ],
      explanation:
        "その通り。背信的悪意者でなければ、登記を先に備えたCが優先します。",
    },
    {
      segments: [
        "AB間の売買がAC間の売買より先であるから、",
        "Bは、登記がなくても、Cに対して甲土地の所有権の取得を対抗することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "不動産の物権変動は、登記をしなければ第三者に対抗できないから",
          correct: true,
        },
        {
          text: "不動産は、先に契約した買主が所有権を対抗できるから",
          correct: false,
        },
        {
          text: "後からした売買は、当然に無効になるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。登記がなければ第三者に対抗できません(177条)。",
    },
    {
      segments: [
        "BもCも所有権移転登記を備えていない場合、",
        "先に契約したBは、Cに対して甲土地の所有権の取得を対抗することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "どちらも登記がないので、互いに所有権の取得を対抗できないから",
          correct: true,
        },
        {
          text: "登記がないときは、先に契約した買主が優先するから",
          correct: false,
        },
        {
          text: "登記がないときは、後から契約した買主が優先するから",
          correct: false,
        },
      ],
      explanation:
        "誤り。登記がなければ、Cに対抗できません(177条)。",
    },
    {
      segments: [
        "Cが背信的悪意者であっても、Cが先に所有権移転登記を備えれば、",
        "Bは、Cに対して甲土地の所有権の取得を対抗することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "背信的悪意者は、登記がないことを主張できる第三者にあたらないから",
          correct: true,
        },
        {
          text: "背信的悪意者でも、登記が先なら常に優先されるから",
          correct: false,
        },
        {
          text: "背信的悪意者に対しても、Bが対抗するには必ず登記が必要だから",
          correct: false,
        },
      ],
      explanation:
        "誤り。背信的悪意者には、登記がなくても対抗できます(判例)。",
    },
  ],
};
