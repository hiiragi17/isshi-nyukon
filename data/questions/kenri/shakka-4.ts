import type { Question } from "@/types";

/** q520 借地借家法(建物賃貸借の更新と期間)(借地借家法26条・29条・35条)。Issue #1096 */
export const shakka4: Question = {
  id: "q520",
  topicId: "q71",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q520 参照",
  },
  lawVersion: {
    revisionId: "403AC0000000090_20230614_505AC0000000053",
    verifiedAgainst: "2023-06-14",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2023-06-14)が基準日と一致しないため checked とする。",
  },
  category: "権利関係(民法)",
  topic: "借地借家法(建物賃貸借の更新と期間)",
  law: "借地借家法26条・29条・35条",
  scenario:
    "建物の賃貸人をA、賃借人をBとする建物の賃貸借(定期建物賃貸借ではない)などについて、次の記述を判定せよ。",
  lesson: [
    "更新。通知をしても、期間満了後にBが使用を続け、Aが遅滞なく異議を述べないと、更新とみなされる(26条2項)。転借人の使用は、賃借人の使用とみなす(同条3項)。",
    "期間と借地上の建物。1年未満の期間は、定めがないものとみなす(29条1項)。借地権の満了で明け渡すべき建物の賃借人には、裁判所が1年を超えない範囲で期限を与えられる場合がある(35条1項)。",
  ],
  choices: [
    {
      segments: [
        "Aが更新をしない旨の通知をした場合でも、期間の満了後にBが使用を継続し、Aが遅滞なく異議を述べなかったときは、契約を更新したものとみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "異議がなければ、使用継続で更新されるから", correct: true },
        { text: "通知をすれば、どんな場合も更新されないから", correct: false },
        { text: "更新には、書面の合意が必要だから", correct: false },
      ],
      explanation:
        "その通り(26条2項)。",
    },
    {
      segments: [
        "建物が適法に転貸されている場合、転借人がする使用の継続は、Bがする使用の継続とみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "転借人の使用は、賃借人の使用とみなすから", correct: true },
        { text: "転借人の使用は、更新に関係しないから", correct: false },
        { text: "転借人は、直接Aと更新するから", correct: false },
      ],
      explanation:
        "その通り(26条3項)。",
    },
    {
      segments: [
        "借地上の建物の賃借人が、借地権の存続期間の満了を1年前までに知らなかった場合に限り、裁判所は、その請求により、知った日から1年を超えない範囲内で、土地の明渡しに相当の期限を与えることができる。",
      ],
      correct: true,
      reasons: [
        { text: "知らなかった賃借人には、期限を与えられるから", correct: true },
        { text: "知っていた賃借人にも、当然に期限を与えるから", correct: false },
        { text: "期限は、5年まで与えられるから", correct: false },
      ],
      explanation:
        "その通り(35条1項)。",
    },
    {
      segments: [
        "期間を1年未満とする建物の賃貸借は、",
        "期間を1年とする建物の賃貸借とみなされる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "期間の定めがないものとみなされるから", correct: true },
        { text: "1年未満の契約は、無効になるから", correct: false },
        { text: "合意した期間が、そのまま有効だから", correct: false },
      ],
      explanation:
        "誤り。期間の定めがないものとみなします(29条1項)。",
    },
  ],
};
