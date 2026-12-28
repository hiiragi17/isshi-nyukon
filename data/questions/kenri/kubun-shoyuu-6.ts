import type { Question } from "@/types";

/** q257 規約の保管・閲覧と管理組合法人(○1つ) */
export const kubunShoyuu6: Question = {
  id: "q257",
  topicId: "q58",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #863)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにする」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q257",
  },
  lawVersion: {
    revisionId: "337AC0000000069_20260401_507AC0000000047",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "区分所有法",
  law: "区分所有法33条・47条",
  scenario: "建物の区分所有等に関する法律に関する次の記述を判定せよ。",
  lesson: [
    "規約は管理者が保管し、利害関係人の閲覧請求は、正当な理由がなければ拒めない。",
    "規約の保管場所は、建物内の見やすい場所に掲示する。",
    "管理組合法人になるには、集会の決議と、主たる事務所の所在地での登記が必要。区分所有者の数の下限はない。",
  ],
  choices: [
    {
      segments: [
        "規約を保管する者は、利害関係人の請求があったときは、",
        "正当な理由がある場合を除いて、規約の閲覧を拒んではならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "閲覧は、正当な理由がなければ拒めないと定められているから",
          correct: true,
        },
        {
          text: "規約の閲覧は、区分所有者だけに認められるから",
          correct: false,
        },
        {
          text: "閲覧させるかは、保管する者が自由に決められるから",
          correct: false,
        },
      ],
      explanation:
        "その通り。利害関係人には見せます(33条2項)。",
    },
    {
      segments: [
        "規約の保管場所は、",
        "区分所有者に書面で通知すれば、建物内に掲示しなくてもよい。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "保管場所は、建物内の見やすい場所に掲示しなければならないから",
          correct: true,
        },
        {
          text: "保管場所は、登記しなければならないから",
          correct: false,
        },
        {
          text: "保管場所を知らせる義務は、そもそもないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。建物内に掲示します(33条4項)。",
    },
    {
      segments: [
        "区分所有者の団体は、",
        "区分所有者の数が30人以上でなければ、管理組合法人となることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "法人となる要件に、区分所有者の数の下限はないから",
          correct: true,
        },
        {
          text: "管理組合法人となるには、区分所有者が50人以上必要だから",
          correct: false,
        },
        {
          text: "区分所有者の団体は、法人になることができないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。人数の条件はありません(47条1項)。",
    },
    {
      segments: [
        "区分所有者の団体は、",
        "集会で法人となる旨の決議をすれば、登記をしなくても管理組合法人となる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "主たる事務所の所在地で登記をすることによって、法人となるから",
          correct: true,
        },
        {
          text: "都道府県知事の認可を受けることによって、法人となるから",
          correct: false,
        },
        {
          text: "規約に定めるだけで、法人となるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。登記をして初めて法人になります(47条1項)。",
    },
  ],
};
