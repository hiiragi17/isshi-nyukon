import type { Question } from "@/types";

/** q340 遺言の能力と方式(民法963条・968条・969条・975条)。Issue #848 */
export const igonHoushiki: Question = {
  id: "q340",
  topicId: "q62",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-28 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「true にして、レビュー通過後にマージして」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q340 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "遺言の能力と方式",
  law: "民法963条・968条・969条・975条",
  scenario:
    "Aが遺言をしようとしている。",
  lesson: [
    "能力と共同遺言。遺言者は、遺言をする時に能力がなければならない(963条)。2人以上の者が同じ証書で遺言することはできない(975条)。",
    "方式。自筆証書は、全文・日付・氏名を自書して印を押す。添付する財産目録は自書でなくてよいが、毎葉に署名と押印が要る(自書でない記載が両面にある場合は両面。968条)。公正証書は、証人2人以上の立会いと、遺言の趣旨を公証人に口授することが必要(969条)。",
  ],
  choices: [
    {
      segments: [
        "Aは、遺言をする時において、遺言をする能力を有していなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "遺言者は、遺言をする時にその能力を有しなければならないから", correct: true },
        { text: "能力が必要なのは、相続が開始する時であって、遺言の時ではないから", correct: false },
        { text: "遺言は、能力を欠く状態でしても有効だから", correct: false },
      ],
      explanation:
        "その通り。能力の有無は、遺言をした時点で判断します(民法963条)。",
    },
    {
      segments: [
        "AとAの配偶者Bは、",
        "1通の同じ証書で、共同して遺言をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "遺言は、2人以上の者が同一の証書ですることができないから", correct: true },
        { text: "夫婦に限り、共同の遺言が認められているから", correct: false },
        { text: "共同の遺言は、公正証書であれば認められるから", correct: false },
      ],
      explanation:
        "誤り。夫婦でも、1通の証書で一緒に遺言することはできません(民法975条)。",
    },
    {
      segments: [
        "Aが公正証書によって遺言をする場合、",
        "証人は1人の立会いがあれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "公正証書遺言には、証人2人以上の立会いが必要だから", correct: true },
        { text: "公正証書遺言は公証人が作るので、証人は要らないから", correct: false },
        { text: "証人は、3人以上の立会いが必要だから", correct: false },
      ],
      explanation:
        "誤り。証人は2人以上必要です(民法969条1項1号)。",
    },
    {
      segments: [
        "Aの自筆証書遺言に日付の自書がない場合、その遺言は、方式を欠く。",
      ],
      correct: true,
      reasons: [
        { text: "自筆証書遺言は、全文、日付及び氏名を自書し、印を押さなければならないから", correct: true },
        { text: "日付は、後から他人が書き足せば足りるから", correct: false },
        { text: "自筆証書遺言で自書が必要なのは、氏名だけだから", correct: false },
      ],
      explanation:
        "その通り。自筆証書遺言では、日付の自書も欠かせません(民法968条1項)。",
    },
  ],
};
