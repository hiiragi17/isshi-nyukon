import type { Question } from "@/types";

/** q655 契約不適合責任(民法562条・563条・564条・566条)。Issue #1302 */
export const keiyakuFutekigou5: Question = {
  id: "q655",
  topicId: "q40",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。kenri-verification.md q655 参照",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "権利関係(民法)",
  topic: "契約不適合責任",
  law: "民法562条・563条・564条・566条",
  scenario:
    "売主Aは、買主Bに中古建物を売り、引き渡した。契約不適合責任に関して判定せよ。",
  lesson: [
    "追完と代金減額。種類・品質・数量の不適合は追完請求ができ、催告しても追完がなければ程度に応じて代金減額を請求できる(562条・563条)。",
    "期間。種類・品質の不適合は、知った時から1年以内に通知しなければ権利を失う。売主が悪意・重過失なら除く(566条)。",
  ],
  choices: [
    {
      segments: [
        "建物の品質に不適合がある場合、Bは、不適合がBの責めに帰すべき事由によるものでないときは、Aに対し、目的物の修補による履行の追完を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "不適合があれば追完を請求できるから", correct: true },
        { text: "追完の請求はできず解除だけできるから", correct: false },
        { text: "Aに過失がなければ請求できないから", correct: false },
      ],
      explanation:
        "不適合があれば、修理などの追完を請求できます。根拠: 562条1項・2項",
    },
    {
      segments: [
        "Bが相当の期間を定めて追完を催告し、その期間内に追完がないときは、Bは、不適合がBの責めによるものでない限り、その程度に応じて代金の減額を請求することができる。",
      ],
      correct: true,
      reasons: [
        { text: "催告後に追完がなければ減額請求できるから", correct: true },
        { text: "減額請求は催告なしに当然できるから", correct: false },
        { text: "減額請求には裁判所の許可が必要だから", correct: false },
      ],
      explanation:
        "催告しても直らなければ、不適合の程度に応じて代金を減らせます。根拠: 563条1項・3項",
    },
    {
      segments: [
        "Aが引渡しの時に品質の不適合を知っていた場合、Bがその不適合を知った時から1年以内に通知しなかったとしても、不適合を理由とする権利は失われない。",
      ],
      correct: true,
      reasons: [
        { text: "売主が悪意なら1年の通知制限は働かないから", correct: true },
        { text: "通知がなければ必ず権利を失うから", correct: false },
        { text: "悪意の売主には5年の通知期間があるから", correct: false },
      ],
      explanation:
        "売主が知っていた場合は、1年の通知期限は適用されません。根拠: 566条ただし書",
    },
    {
      segments: [
        "Aが引き渡した建物の数量が契約の内容に適合しない場合、Bが追完の請求ができるのは、",
        "引渡しを受けた時から1年以内に通知した場合に限られる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "数量の不適合には566条の1年の通知制限がないから", correct: true },
        { text: "数量の不適合は追完請求できないから", correct: false },
        { text: "数量の不適合は知った時から1年で通知が必要だから", correct: false },
      ],
      explanation:
        "1年の通知制限は種類・品質だけで、数量には適用されません。根拠: 562条1項・566条",
    },
  ],
};
