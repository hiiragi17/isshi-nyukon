import type { Question } from "@/types";

/** q654 相続欠格と廃除(民法891条・892条・894条)。Issue #1302 */
export const souzokuKekkaku4: Question = {
  id: "q654",
  topicId: "q294",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q654 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "相続欠格と廃除",
  law: "民法891条・892条・894条",
  scenario:
    "Aの推定相続人は子B・Cである。相続欠格と廃除に関して判定せよ。",
  lesson: [
    "欠格。故意に被相続人らを死亡させ刑に処せられた者や、遺言書を偽造した者、不当な利益を目的に破棄・隠匿した者などは当然に相続人になれない(891条、最判平9.1.28)。",
    "廃除。虐待・重大な侮辱・著しい非行がある遺留分権利者について、被相続人が家庭裁判所に請求する。取消しはいつでも請求できる(892条・894条)。",
  ],
  choices: [
    {
      segments: [
        "故意にAを死亡させようとして刑に処せられたBは、Aの相続人となることができない。",
      ],
      correct: true,
      reasons: [
        { text: "欠格は未遂でも該当するから", correct: true },
        { text: "死亡の結果がなければ欠格にならないから", correct: false },
        { text: "廃除の請求がなければ相続人のままだから", correct: false },
      ],
      explanation:
        "殺そうとして刑に処せられた者は、相続人になれません。根拠: 891条1号",
    },
    {
      segments: [
        "Bが、相続で不当な利益を得る目的で、Aの遺言書を隠匿した場合、",
        "Aが家庭裁判所に廃除を請求しない限り、Bは相続人の地位を失わない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "不当な利益目的の隠匿は欠格事由で当然に相続権を失うから", correct: true },
        { text: "欠格は裁判所の審判がないと効果がないから", correct: false },
        { text: "隠匿は欠格事由にならないから", correct: false },
      ],
      explanation:
        "不当な利益を目的とする遺言書の隠匿は欠格で、手続なしに相続権を失います。根拠: 891条5号",
    },
    {
      segments: [
        "Cに著しい非行がある場合、Aが請求すれば家庭裁判所が廃除する対象は、",
        "Cに遺留分があるかどうかにかかわらず、すべての推定相続人である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "廃除は遺留分を有する推定相続人に限られるから", correct: true },
        { text: "廃除は子に限られないが非行は必要ないから", correct: false },
        { text: "廃除は配偶者に限られるから", correct: false },
      ],
      explanation:
        "廃除の対象は、遺留分がある推定相続人だけです。根拠: 892条",
    },
    {
      segments: [
        "Aが家庭裁判所の審判で子Cを廃除した後、Cを許すことにした場合、",
        "Aは、廃除の取消しを請求することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "いつでも廃除の取消しを請求できるから", correct: true },
        { text: "取消しは相続開始から1年以内に限るから", correct: false },
        { text: "取消しには他の相続人の同意が必要だから", correct: false },
      ],
      explanation:
        "廃除は、被相続人がいつでも取消しを請求できます。根拠: 894条1項",
    },
  ],
};
