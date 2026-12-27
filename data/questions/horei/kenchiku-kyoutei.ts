import type { Question } from "@/types";

/** q285 建築協定の締結・認可・効力・廃止(○1つ) */
export const kenchikuKyoutei: Question = {
  id: "q285",
  topicId: "q285",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #897)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「Trueにして」(別セッション経由)で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q285",
  },
  lawVersion: {
    revisionId: "325AC0000000201_20260401_507AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "法令上の制限",
  topic: "建築協定",
  law: "建築基準法69条・70条・75条・76条・76条の3",
  scenario: "建築基準法の建築協定について、次の記述を判定せよ。",
  lesson: [
    "建築協定は、市町村が条例で定めた区域で締結できる。特定行政庁の認可が必要。",
    "締結には、土地の所有者等の全員の合意が必要。借地権の目的の土地は、借地権者の合意があれば、その土地の所有者の合意はなくてよい。",
    "認可の公告のあとで所有者等になった人にも、原則として効力が及ぶ。",
    "廃止は、過半数の合意を定め、認可を受ける。",
    "所有者が一人の土地でも定められる。認可から3年以内に所有者等が2人以上になった時から、通常の協定と同じ効力をもつ。",
  ],
  choices: [
    {
      segments: [
        "建築協定を締結しようとする土地の所有者等は、建築協定書を作成し、",
        "特定行政庁の認可を受けなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "協定書を特定行政庁に出して認可を受ける仕組みだから",
          correct: true,
        },
        {
          text: "協定は、届出だけで効力が生じるから",
          correct: false,
        },
        {
          text: "認可をするのは、国土交通大臣だから",
          correct: false,
        },
      ],
      explanation:
        "その通り(70条1項)。",
    },
    {
      segments: [
        "建築協定を廃止するには、",
        "土地の所有者等の全員の合意が必要である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "廃止は、過半数の合意を定めて認可を受ければよいから",
          correct: true,
        },
        {
          text: "廃止は、締結と同じく全員の合意が必要だから",
          correct: false,
        },
        {
          text: "廃止は、特定行政庁が職権でするから",
          correct: false,
        },
      ],
      explanation:
        "誤り。過半数の合意です(76条1項)。",
    },
    {
      segments: [
        "認可の公告があった建築協定は、",
        "公告の日より後に土地を買った人には、効力が及ばない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "公告のあとで所有者等になった人にも効力が及ぶのが原則だから",
          correct: true,
        },
        {
          text: "建築協定は、締結した本人だけを拘束するから",
          correct: false,
        },
        {
          text: "効力が及ぶのは、借地権者だけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。原則として及びます(75条)。",
    },
    {
      segments: [
        "協定ができる区域内の土地で、所有者等が一人しかいないときは、",
        "その所有者は建築協定を定めることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "一人の所有者でも、認可を受けて定められるから",
          correct: true,
        },
        {
          text: "協定は、二人以上の合意がないと作れないから",
          correct: false,
        },
        {
          text: "一人の土地は、都市計画で定めるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。定められます(76条の3第1項)。",
    },
  ],
};
