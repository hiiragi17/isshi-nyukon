import type { Question } from "@/types";

/** q336 遺贈の効力(民法985条・986条・990条・994条)。Issue #848 */
export const izouKouryoku: Question = {
  id: "q336",
  topicId: "q62",
  addedAt: "2026-12-28",
  verified: false,
  source: {
    level: "unverified",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と見比べて作問した(AIの下書き照合。人は確認していない)。kenri-verification.md q336 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "unchecked",
  },
  category: "権利関係(民法)",
  topic: "遺言・遺留分・配偶者居住権",
  law: "民法985条・986条・990条・994条",
  scenario:
    "Aは、自己の財産をBに遺贈する旨の有効な遺言をした。",
  lesson: [
    "効力の時期と放棄。遺言は、遺言者の死亡の時から効力を生ずる。停止条件を付け、死亡後に条件が成就したときは、その時から(985条)。受遺者は、遺言者の死亡後いつでも遺贈を放棄でき、放棄は死亡の時にさかのぼる(986条。包括受遺者は相続人と同じ扱いになるため、放棄は相続の放棄の手続による。990条)。",
    "包括受遺者と失効。包括受遺者は、相続人と同一の権利義務を持つ(990条)。遺言者の死亡以前に受遺者が死亡したときは、遺贈は効力を生じない(994条1項)。",
  ],
  choices: [
    {
      segments: [
        "遺贈に停止条件を付した場合において、その条件がAの死亡後に成就したときは、遺言は、条件が成就した時から効力を生ずる。",
      ],
      correct: true,
      reasons: [
        { text: "停止条件が遺言者の死亡後に成就したときは、条件成就の時から効力を生ずるから", correct: true },
        { text: "遺言は、条件の有無にかかわらず、常に死亡の時から効力を生ずるから", correct: false },
        { text: "停止条件を付けた遺言は、無効だから", correct: false },
      ],
      explanation:
        "その通り。条件付きの遺言は、条件がかなった時から効力が出ます(民法985条2項)。",
    },
    {
      segments: [
        "BがAより先に死亡した場合、",
        "Bの相続人が、Bに代わって遺贈を受ける。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "遺言者の死亡以前に受遺者が死亡したときは、遺贈は効力を生じないから", correct: true },
        { text: "受遺者の地位は、当然に相続人へ引き継がれるから", correct: false },
        { text: "遺贈の目的物は、受遺者の死亡により国庫に帰属するから", correct: false },
      ],
      explanation:
        "誤り。先に亡くなった人への遺贈は効力を生じません。代襲のような引き継ぎはありません(民法994条1項)。",
    },
    {
      segments: [
        "Bが包括受遺者である場合でも、",
        "Bは、Aの債務を承継しない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "包括受遺者は、相続人と同一の権利義務を有するから", correct: true },
        { text: "受遺者は、財産だけを受け取り、債務は一切負わないから", correct: false },
        { text: "債務を承継するのは、法定相続人に限られるから", correct: false },
      ],
      explanation:
        "誤り。包括受遺者は相続人と同じ扱いなので、債務も引き継ぎます(民法990条)。",
    },
    {
      segments: [
        "Bが特定の土地の遺贈を受ける場合、Bは、Aの死亡後、いつでも遺贈の放棄をすることができる。",
      ],
      correct: true,
      reasons: [
        { text: "受遺者は、遺言者の死亡後、いつでも遺贈の放棄をすることができるから", correct: true },
        { text: "遺贈の放棄は、相続の開始を知った時から3か月以内に家庭裁判所にしなければならないから", correct: false },
        { text: "遺贈は、受け取る前に放棄することができないから", correct: false },
      ],
      explanation:
        "その通り。特定の財産の遺贈は、死亡後いつでも放棄できます(民法986条1項)。",
    },
  ],
};
