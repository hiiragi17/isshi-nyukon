import type { Question } from "@/types";

/** q314 法定相続分の割合(○3つ) */
export const houteiSouzokubun: Question = {
  id: "q314",
  topicId: "q23",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #931)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにしていい」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q314",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "法定相続分",
  law: "民法900条",
  scenario: "法定相続分に関する次の記述を判定せよ。",
  lesson: [
    "配偶者と子は、各2分の1。",
    "配偶者と直系尊属は、配偶者3分の2、直系尊属3分の1。",
    "配偶者と兄弟姉妹は、配偶者4分の3、兄弟姉妹4分の1。",
    "父母の一方だけが同じ兄弟姉妹は、父母の双方が同じ兄弟姉妹の2分の1。",
  ],
  choices: [
    {
      segments: [
        "配偶者と子が相続人であるときは、",
        "配偶者の相続分と子の相続分は、各2分の1である。",
      ],
      correct: true,
      reasons: [
        {
          text: "配偶者と子の場合は、各2分の1と定められているから",
          correct: true,
        },
        {
          text: "配偶者と子の場合は、配偶者が3分の2だから",
          correct: false,
        },
        {
          text: "配偶者と子の場合は、全員が均等に分けるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(900条1号)。",
    },
    {
      segments: [
        "配偶者と直系尊属が相続人であるときは、",
        "配偶者の相続分は3分の2、直系尊属の相続分は3分の1である。",
      ],
      correct: true,
      reasons: [
        {
          text: "配偶者と直系尊属の場合は、3分の2と3分の1だから",
          correct: true,
        },
        {
          text: "配偶者と直系尊属の場合は、各2分の1だから",
          correct: false,
        },
        {
          text: "配偶者がいれば、直系尊属は相続できないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(900条2号)。",
    },
    {
      segments: [
        "父母の一方のみを同じくする兄弟姉妹の相続分は、",
        "父母の双方を同じくする兄弟姉妹の相続分の2分の1である。",
      ],
      correct: true,
      reasons: [
        {
          text: "父母の一方だけが同じ兄弟姉妹は、半分と定められているから",
          correct: true,
        },
        {
          text: "兄弟姉妹の相続分は、父母が異なっても同じだから",
          correct: false,
        },
        {
          text: "父母の一方だけが同じ兄弟姉妹は、相続できないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(900条4号ただし書)。",
    },
    {
      segments: [
        "配偶者と兄弟姉妹が相続人であるときは、",
        "配偶者の相続分は3分の2、兄弟姉妹の相続分は3分の1である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "配偶者と兄弟姉妹の場合は、4分の3と4分の1だから",
          correct: true,
        },
        {
          text: "配偶者と兄弟姉妹の場合は、各2分の1だから",
          correct: false,
        },
        {
          text: "配偶者がいれば、兄弟姉妹は相続できないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。配偶者は4分の3です(900条3号)。",
    },
  ],
};
