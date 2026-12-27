import type { Question } from "@/types";

/** q286 土地の有償譲渡の届出・買取りの申出・譲渡の制限(○1つ) */
export const kouhakuHou: Question = {
  id: "q286",
  topicId: "q286",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #898)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「Trueにして」(別セッション経由)で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q286",
  },
  lawVersion: {
    revisionId: "347AC0000000066_20260401_507AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "法令上の制限",
  topic: "公有地拡大推進法",
  law: "公有地の拡大の推進に関する法律4条・5条・6条・8条",
  scenario: "公有地の拡大の推進に関する法律について、次の記述を判定せよ。",
  lesson: [
    "都市計画施設の区域内の土地などを有償で譲り渡すときは、事前に届け出る。町村は町村長を経由して知事へ、市は市長へ。",
    "地方公共団体等による買取りを希望する人は、申し出ることもできる。",
    "届出や申出があると、知事や市長は、3週間以内に買取りの協議をする団体を定めて通知する。",
    "通知を受けた人は、正当な理由がなければ協議を拒めない。",
    "一定の期間は、地方公共団体等以外に譲り渡してはならない。",
  ],
  choices: [
    {
      segments: [
        "都市計画施設の区域内の土地を有償で譲り渡そうとする場合の届出は、",
        "契約を締結した後にすれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "有償で譲り渡そうとするときに、あらかじめ届け出るから",
          correct: true,
        },
        {
          text: "届出は、登記の後にする決まりだから",
          correct: false,
        },
        {
          text: "届出は、引渡しの後にする決まりだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。譲り渡そうとするときに届け出ます(4条1項)。",
    },
    {
      segments: [
        "一定規模以上の都市計画区域内の土地の所有者は、地方公共団体等による買取りを希望するときは、",
        "その旨を申し出ることができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "届出とは別に、所有者から買取りを申し出る制度があるから",
          correct: true,
        },
        {
          text: "買取りは、地方公共団体の側からしか始められないから",
          correct: false,
        },
        {
          text: "申し出ができるのは、国だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り(5条1項)。",
    },
    {
      segments: [
        "買取りの協議を行う旨の通知を受けた者は、",
        "理由がなくても、自由に協議を拒むことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "正当な理由がなければ、協議を拒めないから",
          correct: true,
        },
        {
          text: "協議は任意なので、拒むのは自由だから",
          correct: false,
        },
        {
          text: "拒めないのは、地方公共団体の側だから",
          correct: false,
        },
      ],
      explanation:
        "誤り。正当な理由がなければ拒めません(6条4項)。",
    },
    {
      segments: [
        "公有地の拡大の推進に関する法律により土地の有償譲渡を届け出た者は、",
        "届出をすれば直ちに、その土地を地方公共団体等以外の者に譲り渡すことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "通知などの一定の時までは、地方公共団体等以外に譲り渡せないから",
          correct: true,
        },
        {
          text: "届出をすれば、制限は何もないから",
          correct: false,
        },
        {
          text: "譲渡が制限されるのは、申出をした場合だけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。一定の期間は譲り渡せません(8条)。",
    },
  ],
};
