import type { Question } from "@/types";

/** q643 宅建士(登録・宅建士証)(宅建業法19条の2・20条・22条の2)。Issue #1302 */
export const takkenshi6: Question = {
  id: "q643",
  topicId: "q16",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q643 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "宅建士(登録・宅建士証)",
  law: "宅建業法19条の2・20条・22条の2",
  scenario:
    "宅地建物取引士の登録と取引士証に関して、次の記述を判定せよ。",
  lesson: [
    "登録。登録事項に変更があれば遅滞なく変更の登録を申請する(20条)。他県の業者の事務所で業務に従事するときは登録の移転を申請できる(19条の2)。",
    "取引士証。有効期間は5年。移転で効力を失う。交付には原則として知事指定の講習(申請前6か月以内)が必要(22条の2)。関係者の請求があれば提示する(22条の4)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引士は、取引の関係者から請求があったときは、宅地建物取引士証を提示しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "提示義務が定められているから", correct: true },
        { text: "重要事項説明の時だけだから", correct: false },
        { text: "業者の指示があるときだけだから", correct: false },
      ],
      explanation:
        "求められたら、取引士証を見せます。根拠: 22条の4",
    },
    {
      segments: [
        "登録を受けている者は、登録を受けている事項に変更があったときは、",
        "5年ごとの取引士証の更新の際に、まとめて変更の登録を申請すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "遅滞なく申請する必要があるから", correct: true },
        { text: "更新時で足りるから", correct: false },
        { text: "変更の登録は不要だから", correct: false },
      ],
      explanation:
        "変更があれば、遅滞なく申請します。根拠: 20条",
    },
    {
      segments: [
        "取引士証の交付を受けた後に登録の移転があった場合、",
        "従前の取引士証は、有効期間の満了までそのまま効力を有する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "移転により効力を失うから", correct: true },
        { text: "有効期間内は有効だから", correct: false },
        { text: "新しい知事に届け出れば有効だから", correct: false },
      ],
      explanation:
        "登録の移転で、古い取引士証は効力を失います。根拠: 22条の2第4項",
    },
    {
      segments: [
        "試験に合格した日から1年を超えて、初めて取引士証の交付を受けようとする者は、",
        "知事が指定する講習を受講する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "初めての交付で合格から1年超なら講習が必要だから", correct: true },
        { text: "講習は更新のときだけだから", correct: false },
        { text: "合格者は免除されるから", correct: false },
      ],
      explanation:
        "合格から1年を超えて初めて交付を受けるときは、講習を受けます。根拠: 22条の2第2項",
    },
  ],
};
