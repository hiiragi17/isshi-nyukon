import type { Question } from "@/types";

/** q404 法定相続分(民法900条)。Issue #848 */
export const houteiSouzokubun2: Question = {
  id: "q404",
  topicId: "q23",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「trueにするだけ」で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q404 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "法定相続分",
  law: "民法900条",
  scenario:
    "法定相続分に関する次の記述を判定せよ。遺言や相続分の指定はなく、記述にある者のほかに相続人はいないものとする。",
  lesson: [
    "組合せ。配偶者と子は各2分の1。配偶者と直系尊属は3分の2と3分の1。配偶者と兄弟姉妹は4分の3と4分の1(900条1号〜3号)。",
    "同じ順位が複数。子・直系尊属・兄弟姉妹が数人いれば、等しく分ける。父母の一方だけが同じ兄弟姉妹は、双方が同じ兄弟姉妹の2分の1(900条4号)。",
  ],
  choices: [
    {
      segments: [
        "相続人が配偶者と子2人であるとき、子の相続分は、それぞれ4分の1である。",
      ],
      correct: true,
      reasons: [
        { text: "子全体の2分の1を、2人で等しく分けるから", correct: true },
        { text: "子は、それぞれ3分の1だから", correct: false },
        { text: "子は、それぞれ2分の1だから", correct: false },
      ],
      explanation:
        "その通り。2分の1を2人で分けます(900条1号・4号)。",
    },
    {
      segments: [
        "相続人が配偶者と直系尊属であるとき、",
        "配偶者の相続分と直系尊属の相続分は、各2分の1である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "配偶者が3分の2、直系尊属が3分の1だから", correct: true },
        { text: "配偶者が4分の3、直系尊属が4分の1だから", correct: false },
        { text: "配偶者がいれば、直系尊属は相続しないから", correct: false },
      ],
      explanation:
        "誤り。3分の2と3分の1です(900条2号)。",
    },
    {
      segments: [
        "相続人が配偶者と兄弟姉妹であるとき、",
        "兄弟姉妹の相続分は、3分の1である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "兄弟姉妹の相続分は、4分の1だから", correct: true },
        { text: "兄弟姉妹の相続分は、2分の1だから", correct: false },
        { text: "兄弟姉妹は、配偶者がいれば相続しないから", correct: false },
      ],
      explanation:
        "誤り。4分の1です(900条3号)。",
    },
    {
      segments: [
        "嫡出でない子の相続分は、",
        "嫡出である子の相続分の2分の1である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "子が数人いれば、相続分は等しいから", correct: true },
        { text: "嫡出でない子は、相続できないから", correct: false },
        { text: "嫡出でない子は、3分の1だから", correct: false },
      ],
      explanation:
        "誤り。子の相続分は等しくなります(900条4号)。",
    },
  ],
};
