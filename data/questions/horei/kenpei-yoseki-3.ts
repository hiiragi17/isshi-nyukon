import type { Question } from "@/types";

/** q420 建蔽率・容積率(建築基準法52条・53条)。Issue #848 */
export const kenpeiYoseki3: Question = {
  id: "q420",
  topicId: "q9",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにしてマージ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q420 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000201_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "法令上の制限",
  topic: "建蔽率・容積率",
  law: "建築基準法52条・53条",
  scenario:
    "建蔽率と容積率に関する次の記述を判定せよ。",
  lesson: [
    "建蔽率。特定行政庁が指定する角地は10分の1を加算。敷地が限度の異なる地域にわたるときは、面積の割合で按分して合計する。巡査派出所、公衆便所、公共用歩廊などには適用しない(53条)。",
    "容積率。前面道路の幅員が12m未満のときは、都市計画の限度と、幅員に一定の数値を乗じた値の、両方を超えられない(52条1項・2項)。",
  ],
  choices: [
    {
      segments: [
        "街区の角にある敷地で特定行政庁が指定するものの内にある建築物は、建蔽率の限度に10分の1が加算される。",
      ],
      correct: true,
      reasons: [
        { text: "指定された角地は、10分の1の緩和があるから", correct: true },
        { text: "加算されるのは、容積率の限度だから", correct: false },
        { text: "角地は、指定がなくても10分の2が加算されるから", correct: false },
      ],
      explanation:
        "その通り(53条3項2号)。",
    },
    {
      segments: [
        "前面道路の幅員が12m未満の場合、容積率の限度は、都市計画で定められた数値と、幅員に一定の数値を乗じた値のうち、小さい方になる。",
      ],
      correct: true,
      reasons: [
        { text: "両方の制限を満たす必要があるから", correct: true },
        { text: "大きい方を選べるから", correct: false },
        { text: "前面道路の幅員は、建蔽率にだけ影響するから", correct: false },
      ],
      explanation:
        "その通り(52条1項・2項)。",
    },
    {
      segments: [
        "建築物の敷地が、建蔽率の限度が異なる2つの地域にわたる場合、建蔽率の限度は、各地域の限度に敷地の面積の割合を乗じたものの合計となる。",
      ],
      correct: true,
      reasons: [
        { text: "面積の割合で按分するから", correct: true },
        { text: "過半の属する地域の限度が全体に適用されるから", correct: false },
        { text: "厳しい方の限度が全体に適用されるから", correct: false },
      ],
      explanation:
        "その通り(53条2項)。",
    },
    {
      segments: [
        "巡査派出所には、",
        "建蔽率の制限が適用される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "巡査派出所は、建蔽率の制限の適用除外だから", correct: true },
        { text: "巡査派出所は、建蔽率が10分の8に固定されるから", correct: false },
        { text: "適用除外になるのは、公園内の建築物だけだから", correct: false },
      ],
      explanation:
        "誤り。適用されません(53条6項2号)。",
    },
  ],
};
