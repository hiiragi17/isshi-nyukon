import type { Question } from "@/types";

/** q397 遊休土地(国土利用計画法28条〜30条・32条)。Issue #848 */
export const yuukyuuTochi2: Question = {
  id: "q397",
  topicId: "q287",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」(別セッション経由)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q397 参照",
  },
  lawVersion: {
    revisionId: "349AC1000000092_20250601_504AC0000000068",
    verifiedAgainst: "2025-06-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 を asof=2026-04-01 で取得した版で照合した(基準日時点の内容)。",
  },
  category: "法令上の制限",
  topic: "遊休土地",
  law: "国土利用計画法28条〜30条・32条",
  scenario:
    "国土利用計画法の遊休土地に関する措置について、次の記述を判定せよ。",
  lesson: [
    "通知と計画。知事は、要件に当たる土地の所有者などに、遊休土地である旨を通知する。市町村長は、通知すべき旨を知事に申し出ることができる(28条)。通知を受けた人は、6週間以内に、利用か処分の計画を市町村長を経由して知事に届け出る(29条1項)。",
    "助言と協議。知事は、計画を届け出た人に必要な助言ができる(30条)。勧告に従わないときは、買取りの協議をする者を定めて通知する。通知を受けた人は、正当な理由がなければ協議を拒めない(32条)。",
  ],
  choices: [
    {
      segments: [
        "都道府県知事は、遊休土地の利用または処分に関する計画を届け出た者に対し、その土地の有効かつ適切な利用の促進に関し、必要な助言をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "知事は、届出をした人に助言ができるから", correct: true },
        { text: "知事は、助言をせず直ちに買い取るから", correct: false },
        { text: "助言ができるのは、国土交通大臣だけだから", correct: false },
      ],
      explanation:
        "その通り(30条)。",
    },
    {
      segments: [
        "遊休土地である旨の通知を受けた者は、利用または処分の計画を、",
        "市町村長を経由せず、直接、都道府県知事に届け出なければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "計画は、市町村長を経由して知事に届け出るから", correct: true },
        { text: "計画の届出先は、国土交通大臣だから", correct: false },
        { text: "計画は、市町村長が作るものだから", correct: false },
      ],
      explanation:
        "誤り。市町村長を経由します(29条1項)。",
    },
    {
      segments: [
        "遊休土地の買取りの協議を行う旨の通知を受けた者は、",
        "正当な理由がなくても、協議を拒むことができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "正当な理由がなければ、協議を拒めないから", correct: true },
        { text: "協議を拒めないのは、地方公共団体の側だから", correct: false },
        { text: "協議は任意で、拒むのは自由だから", correct: false },
      ],
      explanation:
        "誤り。正当な理由がなければ拒めません(32条2項)。",
    },
    {
      segments: [
        "市町村長は、区域内に遊休土地の要件に当たる土地があるときは、",
        "自ら、その所有者に遊休土地である旨を通知する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "通知するのは知事で、市町村長は申出をするから", correct: true },
        { text: "通知するのは、国土交通大臣だから", correct: false },
        { text: "市町村長は、土地を直ちに収用するから", correct: false },
      ],
      explanation:
        "誤り。市町村長は知事に申し出ます(28条2項)。",
    },
  ],
};
