import type { Question } from "@/types";

/** q405 土地(5問免除・土地の知識)。Issue #848 */
export const tochi2: Question = {
  id: "q405",
  topicId: "q55",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "secondary",
    answerLevel: "secondary",
    note: "2026-12-29 に AI が土地の一般知識と q55 の記述を見比べて作問した(照合すべき条文のない分野で、一次ソースはない)。4肢・理由・解説・レッスンを見比べ、hiiragi17 の指示「tureにして」(true にする指示)で verified を true にした。確認したのは AI のみで、人は確認していない。zei-verification.md q405 参照",
  },
  lawVersion: {
    driftChecked: "unchecked",
    note: "照合すべき法令(版)が存在しない一般常識分野のため、版ドリフト・examBasisDate の概念は適用されない。",
  },
  category: "税・その他",
  topic: "土地",
  law: "5問免除・土地の知識",
  scenario:
    "宅地の地形や造成の状態と安全性に関する次の記述を判定せよ。",
  lesson: [
    "地形。台地は水はけがよく地盤が安定し、宅地に適する。低地でも自然堤防は比較的適するが、後背湿地や旧河道は軟弱なことが多い。台地上の浅い谷や窪地は浸水しやすい。",
    "災害の危険。液状化は、地下水位が高く緩い砂の地盤で起こりやすい。盛土の造成地は、地盤の沈下や滑りに注意する。",
  ],
  choices: [
    {
      segments: [
        "自然堤防は、周囲の低地よりもやや高く、低地の中では比較的、宅地に適している。",
      ],
      correct: true,
      reasons: [
        { text: "周囲より少し高く、水はけがよい微高地だから", correct: true },
        { text: "自然堤防は、低地で最も軟弱な地盤だから", correct: false },
        { text: "自然堤防は、洪水時に必ず水没するから", correct: false },
      ],
      explanation:
        "その通り。低地の中では向いています。",
    },
    {
      segments: [
        "地下水位が高い、緩く締まった砂の埋立地は、地震の際に液状化が起こる危険性が高い。",
      ],
      correct: true,
      reasons: [
        { text: "水を含んだ緩い砂は、揺れで液状になりやすいから", correct: true },
        { text: "埋立地は、締め固められて液状化しないから", correct: false },
        { text: "液状化は、粘土の地盤だけで起こるから", correct: false },
      ],
      explanation:
        "その通り。埋立地は代表例です。",
    },
    {
      segments: [
        "台地の上にある浅い谷や窪地は、集中豪雨の際に浸水するおそれがある。",
      ],
      correct: true,
      reasons: [
        { text: "周りより低く、雨水が集まるから", correct: true },
        { text: "台地の上は、浸水が起こらないから", correct: false },
        { text: "浅い谷は、雨水がすぐに流れ去るから", correct: false },
      ],
      explanation:
        "その通り。台地の上でも注意が必要です。",
    },
    {
      segments: [
        "谷を埋めた造成地の盛土部分は、",
        "切土部分と同じように地盤が安定しており、地震の際に沈下や滑りが起こるおそれはない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "盛土は締固めが不十分になりやすく、沈下や滑りのおそれがあるから", correct: true },
        { text: "盛土は、切土より常に地盤が固いから", correct: false },
        { text: "谷を埋めると、地下水がなくなるから", correct: false },
      ],
      explanation:
        "誤り。谷を埋めた盛土は、沈下や滑りに注意します。",
    },
  ],
};
