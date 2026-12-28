import type { Question } from "@/types";

/** q259 遺言の撤回と危急時の遺言(○1つ) */
export const igon3: Question = {
  id: "q259",
  topicId: "q62",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #865)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにする」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q259",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "遺言・遺留分",
  law: "民法976条・1023条・1025条・1026条",
  scenario: "遺言に関する次の記述を判定せよ。",
  lesson: [
    "遺言は、いつでも、遺言の方式に従って撤回できる。撤回する権利は放棄できない。",
    "前の遺言と後の遺言が抵触する部分は、後の遺言で撤回したとみなす。",
    "死亡の危急に迫った者の遺言は、証人3人以上の立会いが必要で、遺言の日から20日以内に家庭裁判所に確認を請求し、確認を得なければ効力を生じない。",
  ],
  choices: [
    {
      segments: [
        "前の遺言が後の遺言と抵触するときは、",
        "その抵触する部分については、後の遺言で前の遺言を撤回したものとみなす。",
      ],
      correct: true,
      reasons: [
        {
          text: "抵触する部分は、後の遺言で撤回したとみなされるから",
          correct: true,
        },
        {
          text: "抵触するときは、両方の遺言の全部が無効になるから",
          correct: false,
        },
        {
          text: "先にした遺言が、常に優先するから",
          correct: false,
        },
      ],
      explanation:
        "その通り。食い違う部分は、新しい遺言が勝ちます(1023条1項)。",
    },
    {
      segments: [
        "遺言者は、",
        "遺言を撤回する権利を、あらかじめ放棄することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "遺言を撤回する権利は、放棄することができないから",
          correct: true,
        },
        {
          text: "公正証書で放棄すれば有効だから",
          correct: false,
        },
        {
          text: "家庭裁判所の許可があれば放棄できるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。撤回する権利は、放棄できません(1026条)。",
    },
    {
      segments: [
        "死亡の危急に迫った者がする遺言は、",
        "証人1人の立会いがあれば、することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "証人3人以上の立会いが必要だから",
          correct: true,
        },
        {
          text: "証人は2人以上でよいから",
          correct: false,
        },
        {
          text: "危急時には、証人がいなくてもよいから",
          correct: false,
        },
      ],
      explanation:
        "誤り。証人は3人以上です(976条1項)。",
    },
    {
      segments: [
        "死亡の危急に迫った者がした遺言は、",
        "家庭裁判所の確認を得なくても、効力を生じる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "遺言の日から20日以内に確認を請求し、確認を得なければ、効力を生じないから",
          correct: true,
        },
        {
          text: "確認は、相続が始まってから1年以内に得ればよいから",
          correct: false,
        },
        {
          text: "確認を得るのは、遺言書を紛失した場合だけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。20日以内に確認を請求して、確認を得る必要があります(976条4項)。",
    },
  ],
};
