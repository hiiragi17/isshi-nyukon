import type { Question } from "@/types";

/** q491 相続欠格と廃除(手続と要件)(民法891条・892条・894条・895条)。Issue #1096 */
export const souzokuKekkaku3: Question = {
  id: "q491",
  topicId: "q294",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q491 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "相続欠格と廃除(手続と要件)",
  law: "民法891条・892条・894条・895条",
  scenario:
    "相続人の資格を失う場合と手続について、次の記述を判定せよ。",
  lesson: [
    "廃除の要件と取消し。虐待、重大な侮辱、著しい非行があるとき、被相続人は遺留分を有する推定相続人の廃除を請求できる(892条)。廃除の取消しは遺言でもできる(894条2項)。",
    "手続中の相続と欠格。廃除の請求後、審判の確定前に相続が始まれば、家庭裁判所は遺産の管理に必要な処分を命じられる(895条1項)。詐欺や強迫で遺言の撤回を妨げた者は、当然に相続人になれない(891条3号)。",
  ],
  choices: [
    {
      segments: [
        "推定相続人の廃除の請求があった後、その審判が確定する前に相続が開始したときは、家庭裁判所は、利害関係人の請求により、遺産の管理について必要な処分を命ずることができる。",
      ],
      correct: true,
      reasons: [
        { text: "確定前に相続が始まれば、遺産の管理が必要だから", correct: true },
        { text: "相続が始まると、廃除の手続は無効になるから", correct: false },
        { text: "遺産の管理は、裁判所が関与できないから", correct: false },
      ],
      explanation:
        "その通り(895条1項)。",
    },
    {
      segments: [
        "遺留分を有する推定相続人に著しい非行があっても、",
        "被相続人への虐待や重大な侮辱がなければ、廃除を請求することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "著しい非行だけでも、廃除を請求できるから", correct: true },
        { text: "廃除は、犯罪をした場合に限られるから", correct: false },
        { text: "廃除は、遺言でしか行えないから", correct: false },
      ],
      explanation:
        "誤り。著しい非行も廃除の理由です(892条)。",
    },
    {
      segments: [
        "被相続人は、遺言で、推定相続人の廃除の取消しの意思を表示することは、",
        "することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "廃除の取消しにも、遺言の規定が準用されるから", correct: true },
        { text: "廃除は、一度認められると取り消せないから", correct: false },
        { text: "取消しは、生前に本人と合意した場合だけだから", correct: false },
      ],
      explanation:
        "誤り。遺言でもできます(894条2項・893条)。",
    },
    {
      segments: [
        "詐欺又は強迫によって被相続人が遺言を撤回することを妨げた者は、",
        "廃除の請求がなければ、相続人となることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "欠格は、手続なしで当然に生じるから", correct: true },
        { text: "詐欺や強迫は、欠格の理由にならないから", correct: false },
        { text: "妨げた者は、遺留分だけを失うから", correct: false },
      ],
      explanation:
        "誤り。当然に相続人になれません(891条3号)。",
    },
  ],
};
