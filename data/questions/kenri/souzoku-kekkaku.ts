import type { Question } from "@/types";

/** q294 欠格事由・廃除の請求・代襲相続(○1つ) */
export const souzokuKekkaku: Question = {
  id: "q294",
  topicId: "q294",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #907)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「かくにんしてtrueにして」(別セッション経由)で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q294",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "相続欠格と廃除",
  law: "民法887条・891条・892条・893条・894条、最判昭56.4.3・最判平9.1.28",
  scenario: "相続の欠格と、推定相続人の廃除について、次の記述を判定せよ。",
  lesson: [
    "相続で不当な利益を得る目的で遺言書を偽造したり隠したりした人などは、相続人になれない(欠格)。",
    "方式を整えて被相続人の意思を実現しようとしただけの場合などは、欠格に当たらない(判例)。",
    "廃除は、遺留分のある推定相続人に虐待や重大な侮辱などがあるとき、被相続人が家庭裁判所に請求する。",
    "遺言で廃除の意思を示したときは、遺言執行者が請求する。効力は死亡の時にさかのぼる。",
    "廃除は、いつでも取消しを請求できる。",
    "子が欠格や廃除で相続権を失っても、その子が代襲する(被相続人の直系卑属でない者は代襲しない)。",
  ],
  choices: [
    {
      segments: [
        "被相続人の子が、相続で不当な利益を得る目的で、相続に関する被相続人の遺言書を偽造した場合は、",
        "その子は、相続人となることができない。",
      ],
      correct: true,
      reasons: [
        {
          text: "遺言書の偽造は、欠格の事由だから",
          correct: true,
        },
        {
          text: "欠格になるには、家庭裁判所の審判が必要だから",
          correct: false,
        },
        {
          text: "偽造をしても、遺留分は相続できるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(891条5号)。",
    },
    {
      segments: [
        "推定相続人の廃除は、遺留分を有しない推定相続人である兄弟姉妹についても、",
        "被相続人が家庭裁判所に請求できる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "廃除の対象は、遺留分のある推定相続人だけだから",
          correct: true,
        },
        {
          text: "廃除は、すべての推定相続人が対象だから",
          correct: false,
        },
        {
          text: "廃除は、家庭裁判所を通さずにできるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。遺留分のある推定相続人が対象です(892条)。",
    },
    {
      segments: [
        "被相続人の子が廃除によって相続権を失った場合は、",
        "その者の子は、代襲して相続人となることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "廃除で相続権を失っても、その子は代襲するから",
          correct: true,
        },
        {
          text: "廃除の効果は、孫にも及ぶから",
          correct: false,
        },
        {
          text: "代襲は、死亡の場合にしか生じないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。代襲します(887条2項)。",
    },
    {
      segments: [
        "被相続人は、推定相続人を廃除した後は、",
        "その廃除の取消しを家庭裁判所に請求することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "廃除の取消しは、いつでも請求できるから",
          correct: true,
        },
        {
          text: "廃除は、確定すると取り消せないから",
          correct: false,
        },
        {
          text: "取消しを請求できるのは、廃除された人だけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。いつでも請求できます(894条1項)。",
    },
  ],
};
