import type { Question } from "@/types";

/** q319 建築協定の合意・変更と一人協定(○3つ) */
export const kenchikuKyoutei2: Question = {
  id: "q319",
  topicId: "q285",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #937)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにしていい」で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q319",
  },
  lawVersion: {
    revisionId: "325AC0000000201_20260401_507AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "法令上の制限",
  topic: "建築協定",
  law: "建築基準法69条・70条・74条・76条の3",
  scenario: "建築基準法の建築協定について、次の記述を判定せよ。",
  lesson: [
    "建築協定は、市町村が条例で定めた場合に締結できる。",
    "協定書には、原則として土地の所有者等の全員の合意が必要(借地権の目的の土地の所有者は、除ける場合がある)。",
    "変更するときは、特定行政庁の認可を受ける。",
    "一人協定は、認可の日から3年以内に所有者等が2以上になった時から効力が生じる。",
  ],
  choices: [
    {
      segments: [
        "区域内に借地権の目的となっている土地がない場合、",
        "建築協定書については、土地の所有者等の全員の合意がなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "協定書には、土地の所有者等の全員の合意が必要だから",
          correct: true,
        },
        {
          text: "協定書は、過半数の合意で足りるから",
          correct: false,
        },
        {
          text: "協定書は、3分の2以上の合意で足りるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(70条3項)。",
    },
    {
      segments: [
        "認可を受けた建築協定の建築物に関する基準を変更しようとする場合には、",
        "その旨を定め、特定行政庁に申請して認可を受けなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "協定の基準の変更には、特定行政庁の認可が必要だから",
          correct: true,
        },
        {
          text: "変更は、合意だけで効力が生じるから",
          correct: false,
        },
        {
          text: "変更は、市町村長への届出で足りるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(74条1項)。",
    },
    {
      segments: [
        "一の所有者以外に土地の所有者等がいない区域の建築協定で認可を受けたものは、認可の日から3年以内に所有者等が2以上となった時から、",
        "通常の認可の公告のあった建築協定と同一の効力を有する。",
      ],
      correct: true,
      reasons: [
        {
          text: "一人協定は、3年以内に所有者等が2以上になった時から効力を持つから",
          correct: true,
        },
        {
          text: "一人協定は、認可の日からすぐに効力を持つから",
          correct: false,
        },
        {
          text: "一人協定は、5年が過ぎれば必ず効力を持つから",
          correct: false,
        },
      ],
      explanation:
        "その通り(76条の3第5項)。",
    },
    {
      segments: [
        "建築協定は、市町村の条例に定めがない区域であっても、",
        "土地の所有者等が合意すれば、締結することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "締結できる旨を、市町村が条例で定めることが必要だから",
          correct: true,
        },
        {
          text: "所有者等が合意すれば、条例は要らないから",
          correct: false,
        },
        {
          text: "必要なのは、都道府県知事の許可だけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。条例の定めが必要です(69条)。",
    },
  ],
};
