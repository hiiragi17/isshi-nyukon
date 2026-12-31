import type { Question } from "@/types";

/** q568 宅建業の免許(欠格と廃業等の届出)(宅地建物取引業法5条・11条)。Issue #1196 */
export const menkyo4: Question = {
  id: "q568",
  topicId: "q15",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q568 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "宅建業の免許(欠格と廃業等の届出)",
  law: "宅地建物取引業法5条・11条",
  scenario:
    "宅地建物取引業の免許に関して、次の記述を判定せよ。",
  lesson: [
    "欠格事由。破産手続開始の決定を受けて復権を得ない者や、宅建業法違反・傷害罪などで罰金刑に処せられ執行を終わった日などから5年を経過しない者は免許を受けられない(5条1項)。",
    "届出。合併で消滅した法人は役員であった者、破産は破産管財人などが30日以内に届け出る。廃業などの届出があると免許は効力を失う(11条)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者である法人が合併により消滅した場合、消滅した法人を代表する役員であった者は、30日以内に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "合併消滅は、代表役員であった者が届け出るから", correct: true },
        { text: "存続する法人の代表者が届け出るから", correct: false },
        { text: "届出は不要だから", correct: false },
      ],
      explanation:
        "その通り(11条1項2号)。",
    },
    {
      segments: [
        "刑法の傷害罪により罰金の刑に処せられた者は、",
        "その刑の執行を終わった日から3年を経過すれば、免許を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "経過が必要な期間は5年だから", correct: true },
        { text: "傷害罪の罰金刑は、欠格事由ではないから", correct: false },
        { text: "罰金を納めれば、すぐ免許を受けられるから", correct: false },
      ],
      explanation:
        "誤り。5年を経過しない者は免許を受けられません(5条1項6号)。",
    },
    {
      segments: [
        "破産手続開始の決定を受けた者は、復権を得た場合でも、",
        "復権を得てから5年を経過しなければ、免許を受けることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "復権を得れば、欠格事由に当たらないから", correct: true },
        { text: "経過が必要な期間は3年だから", correct: false },
        { text: "一度破産すると、免許は受けられないから", correct: false },
      ],
      explanation:
        "誤り。欠格は「復権を得ない者」です(5条1項1号)。",
    },
    {
      segments: [
        "宅地建物取引業を廃止した旨の届出をした場合でも、",
        "免許は、有効期間が満了するまで効力を有する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "届出があると、免許は効力を失うから", correct: true },
        { text: "廃業の届出は、任意だから", correct: false },
        { text: "免許の効力は、取り消すまで続くから", correct: false },
      ],
      explanation:
        "誤り。廃業の届出があると、免許は効力を失います(11条2項)。",
    },
  ],
};
