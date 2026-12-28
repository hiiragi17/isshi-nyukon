import type { Question } from "@/types";

/** q266 不在者の財産の管理人の職務(○1つ) */
export const fuzaisha2: Question = {
  id: "q266",
  topicId: "q177",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #874)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「True にして」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q266",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "不在者の財産管理・失踪宣告",
  law: "民法25条・27条・29条",
  scenario: "Aは管理人を置かずに住所を去り、家庭裁判所がBを不在者Aの財産の管理人に選任した。次の記述を判定せよ。",
  lesson: [
    "不在者が管理人を置かなかったときは、家庭裁判所は、利害関係人か検察官の請求により、必要な処分を命じることができる。",
    "選任された管理人は、財産の目録を作る。費用は不在者の財産から出す。",
    "家庭裁判所は、管理人に担保を立てさせ、報酬を与えることができる。",
    "本人が後で管理人を置いたときは、請求により命令が取り消される。",
  ],
  choices: [
    {
      segments: [
        "家庭裁判所は、管理人と不在者との関係などの事情により、",
        "不在者の財産の中から、Bに相当な報酬を与えることができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "管理人への報酬は、不在者の財産から与えることができるから",
          correct: true,
        },
        {
          text: "管理人は、どんな場合も無報酬だから",
          correct: false,
        },
        {
          text: "報酬は、申し立てた利害関係人が払うものだから",
          correct: false,
        },
      ],
      explanation:
        "その通り。報酬は不在者の財産から出ます(29条2項)。",
    },
    {
      segments: [
        "家庭裁判所の命令の後にAが自ら管理人を置いた場合でも、",
        "家庭裁判所は、その命令を取り消すことができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "請求があれば、家庭裁判所は命令を取り消さなければならないから",
          correct: true,
        },
        {
          text: "命令は、Aが帰るまで変えられないから",
          correct: false,
        },
        {
          text: "管理人を置くと、命令は請求がなくても当然に消えるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。請求により取り消さなければなりません(25条2項)。",
    },
    {
      segments: [
        "家庭裁判所は、",
        "Bに、財産の管理と返還について担保を立てさせることはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "相当の担保を立てさせることができるから",
          correct: true,
        },
        {
          text: "担保を立てるのは、不在者だけだから",
          correct: false,
        },
        {
          text: "担保は、管理人が親族のときは不要と定められているから",
          correct: false,
        },
      ],
      explanation:
        "誤り。担保を立てさせることができます(29条1項)。",
    },
    {
      segments: [
        "Bは管理すべき財産の目録を作成しなければならず、",
        "その費用は、Bが自分の財産から支払う。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "目録の費用は、不在者の財産の中から出すものだから",
          correct: true,
        },
        {
          text: "目録を作る義務は、そもそもないから",
          correct: false,
        },
        {
          text: "目録の費用は、国が負担するものだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。費用は不在者の財産から出します(27条1項)。",
    },
  ],
};
