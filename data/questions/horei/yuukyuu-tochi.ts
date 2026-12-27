import type { Question } from "@/types";

/** q287 遊休土地の通知・計画の届出・勧告・買取り(○3つ) */
export const yuukyuuTochi: Question = {
  id: "q287",
  topicId: "q287",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #899)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「Trueにして」(別セッション経由)で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q287",
  },
  lawVersion: {
    revisionId: "349AC1000000092_20250601_504AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2025-06-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日と基準日が一致しないので checked。",
  },
  category: "法令上の制限",
  topic: "遊休土地",
  law: "国土利用計画法28条・29条・31条・32条",
  scenario: "国土利用計画法の遊休土地に関する措置について、次の記述を判定せよ。",
  lesson: [
    "都道府県知事は、許可や届出にかかる土地で要件に当たるものを、遊休土地である旨を所有者などに通知する。",
    "要件は、一定の面積以上、取得から2年の経過、利用されていないこと、利用を特に促す必要があること。",
    "通知を受けた人は、6週間以内に、利用か処分の計画を市町村長を経由して知事に届け出る。",
    "知事は、土地利用審査会の意見を聴いて、計画の変更などを勧告できる。",
    "勧告に従わないときは、買取りの協議をする団体を定めて通知する。",
  ],
  choices: [
    {
      segments: [
        "遊休土地の通知は、土地の所有者がその土地を取得した後、",
        "2年を経過していることが要件の一つである。",
      ],
      correct: true,
      reasons: [
        {
          text: "取得後2年の経過が要件の一つだから",
          correct: true,
        },
        {
          text: "取得後すぐに通知できるから",
          correct: false,
        },
        {
          text: "要件は、取得後10年の経過だから",
          correct: false,
        },
      ],
      explanation:
        "その通り(28条1項2号)。",
    },
    {
      segments: [
        "遊休土地である旨の通知を受けた者は、",
        "2週間以内に、利用または処分の計画を届け出なければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "届出の期限は、通知の日から6週間以内だから",
          correct: true,
        },
        {
          text: "届出の期限は、通知の日から2週間以内だから",
          correct: false,
        },
        {
          text: "計画の届出は、任意だから",
          correct: false,
        },
      ],
      explanation:
        "誤り。6週間以内です(29条1項)。",
    },
    {
      segments: [
        "知事は、遊休土地について届け出られた計画に従うと土地の有効な利用の促進に支障があると認めるときは、",
        "土地利用審査会の意見を聴いて、計画の変更などを勧告できる。",
      ],
      correct: true,
      reasons: [
        {
          text: "勧告の前に、土地利用審査会の意見を聴く決まりだから",
          correct: true,
        },
        {
          text: "勧告の前に、裁判所の許可が必要だから",
          correct: false,
        },
        {
          text: "知事には、勧告の権限がないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(31条1項)。",
    },
    {
      segments: [
        "遊休土地の利用の計画について知事の勧告を受けた者が従わないときは、",
        "知事は、買取りの協議を行う地方公共団体等を定めて、その旨を通知する。",
      ],
      correct: true,
      reasons: [
        {
          text: "勧告に従わないときは、買取りの協議を行う仕組みだから",
          correct: true,
        },
        {
          text: "勧告に従わないと、土地は自動的に国のものになるから",
          correct: false,
        },
        {
          text: "勧告に従わないと、罰金だけが科されるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(32条1項)。",
    },
  ],
};
