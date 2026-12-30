import type { Question } from "@/types";

/** q447 容積率(建築基準法52条)。Issue #848 */
export const yousekiRitsu3: Question = {
  id: "q447",
  topicId: "q10",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「q445〜q449 は、これまでと同じく原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージしてください。子イシューは #1096 の下に作ってください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q447 参照",
  },
  lawVersion: {
    revisionId: "325AC0000000201_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "法令上の制限",
  topic: "容積率",
  law: "建築基準法52条",
  scenario:
    "建築基準法の容積率について、次の記述を判定せよ。",
  lesson: [
    "地盤面と計画道路。地盤面は、周囲の地面と接する位置の平均の高さ。高低差が3mを超えれば3m以内ごとに見る(52条4項。条例で別に定められる)。計画道路は、許可を受ければ前面道路とみなせる(10項)。",
    "数値と許可。用途地域の容積率は、法の定める数値のうちから都市計画で定める(52条1項)。広い公園などの空地がある建築物は、許可の範囲で限度を超えられる(14項)。",
  ],
  choices: [
    {
      segments: [
        "地方公共団体が条例で別に定めていない場合、地階の容積率の不算入の基準となる地盤面は、建築物が周囲の地面と接する位置の平均の高さの水平面であり、その高低差が3メートルを超えるときは、3メートル以内ごとの平均の高さの水平面である。",
      ],
      correct: true,
      reasons: [
        { text: "地盤面は接する位置の平均の高さで、3mを超えれば区分するから", correct: true },
        { text: "地盤面は、常に道路の中心の高さだから", correct: false },
        { text: "高低差があるときは、最も低い位置を地盤面とするから", correct: false },
      ],
      explanation:
        "その通り(52条4項)。",
    },
    {
      segments: [
        "敷地内に都市計画で定められた計画道路(42条1項4号に該当するものを除く。)がある建築物で、特定行政庁が交通上、安全上、防火上及び衛生上支障がないと認めて許可したものは、その計画道路を前面道路とみなし、計画道路に係る部分の面積は敷地面積に算入しない。",
      ],
      correct: true,
      reasons: [
        { text: "許可を受けた建築物は、計画道路を前面道路とみなすから", correct: true },
        { text: "計画道路は、事業が終わるまで考慮しないから", correct: false },
        { text: "計画道路の部分も、敷地面積に算入するから", correct: false },
      ],
      explanation:
        "その通り(52条10項)。",
    },
    {
      segments: [
        "敷地の周囲に広い公園、広場、道路その他の空地を有する建築物で、特定行政庁が交通上、安全上、防火上及び衛生上支障がないと認めて許可したものは、その許可の範囲内で、容積率の限度を超えることができる。",
      ],
      correct: true,
      reasons: [
        { text: "広い空地がある建築物は、許可の範囲で超えられるから", correct: true },
        { text: "容積率の限度は、どんな場合も超えられないから", correct: false },
        { text: "超えるには、国土交通大臣の認定が必要だから", correct: false },
      ],
      explanation:
        "その通り(52条14項)。",
    },
    {
      segments: [
        "第一種低層住居専用地域内の建築物の容積率の限度は、",
        "都市計画で定めるまでもなく、建築基準法により一律に10分の20となる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "法の定める数値のうちから、都市計画で定めるから", correct: true },
        { text: "この地域には、容積率の制限がないから", correct: false },
        { text: "数値は、特定行政庁が建築のたびに決めるから", correct: false },
      ],
      explanation:
        "誤り。都市計画で定めます(52条1項1号)。",
    },
  ],
};
