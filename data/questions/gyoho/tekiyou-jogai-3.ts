import type { Question } from "@/types";

/** q436 適用の除外と特例(宅建業法77条の2・78条)。Issue #848 */
export const tekiyouJogai3: Question = {
  id: "q436",
  topicId: "q296",
  addedAt: "2026-12-30",
  verified: false,
  source: {
    level: "unverified",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と見比べて作問した(AIの下書き照合。人は確認していない)。gyoho-verification.md q436 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "unchecked",
  },
  category: "宅建業法",
  topic: "適用の除外と特例",
  law: "宅建業法77条の2・78条",
  scenario:
    "宅地建物取引業法の適用の除外や特例について、次の記述を判定せよ。",
  lesson: [
    "国や業者間。国と地方公共団体には、この法律を適用しない。業者間取引には、33条の2と37条の2から43条までを適用しない(78条)。",
    "登録投資法人。認可宅地建物取引業者が資産運用を行う登録投資法人には、免許などの規定を適用しない。31条の3、35条、37条なども適用しない(77条の2)。",
  ],
  choices: [
    {
      segments: [
        "認可宅地建物取引業者がその資産の運用を行う登録投資法人には、宅地建物取引業の免許に関する宅地建物取引業法3条の規定は適用されない。",
      ],
      correct: true,
      reasons: [
        { text: "登録投資法人には、免許の規定を適用しないから", correct: true },
        { text: "登録投資法人も、免許を受ける必要があるから", correct: false },
        { text: "適用が除かれるのは、信託会社だけだから", correct: false },
      ],
      explanation:
        "その通り(77条の2第1項)。",
    },
    {
      segments: [
        "認可宅地建物取引業者がその資産の運用を行う登録投資法人には、成年者である専任の宅地建物取引士の設置に関する31条の3の規定は適用されない。",
      ],
      correct: true,
      reasons: [
        { text: "みなし適用から、31条の3が除かれているから", correct: true },
        { text: "専任の取引士の設置は、すべての者に必要だから", correct: false },
        { text: "除かれるのは、免許の規定だけだから", correct: false },
      ],
      explanation:
        "その通り(77条の2第2項)。",
    },
    {
      segments: [
        "宅地建物取引業者どうしの取引では、自己の所有に属しない宅地建物の売買契約締結の制限(33条の2)は適用されない。",
      ],
      correct: true,
      reasons: [
        { text: "業者間の取引には、33条の2を適用しないから", correct: true },
        { text: "33条の2は、相手を問わず適用するから", correct: false },
        { text: "業者間で除かれるのは、クーリング・オフだけだから", correct: false },
      ],
      explanation:
        "その通り(78条2項)。",
    },
    {
      segments: [
        "国が宅地の分譲を業として行う場合、免許は不要であるが、",
        "営業保証金は供託しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "国には、この法律の規定を適用しないから", correct: true },
        { text: "営業保証金だけは、国も供託するから", correct: false },
        { text: "供託の代わりに、保証協会への加入が必要だから", correct: false },
      ],
      explanation:
        "誤り。供託も不要です(78条1項)。",
    },
  ],
};
