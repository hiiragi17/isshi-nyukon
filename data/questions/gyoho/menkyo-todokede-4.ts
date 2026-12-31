import type { Question } from "@/types";

/** q526 免許の届出(破産・解散と取引の結了)(宅建業法11条・76条)。Issue #1096 */
export const menkyoTodokede4: Question = {
  id: "q526",
  topicId: "q72",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q526 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "免許の届出(破産・解散と取引の結了)",
  law: "宅建業法11条・76条",
  scenario:
    "宅地建物取引業者の届出などについて、次の記述を判定せよ。",
  lesson: [
    "届出をする者。破産手続開始の決定では破産管財人、合併と破産以外の理由の解散では清算人が、30日以内に届け出る(11条1項3号・4号)。この届出などで免許は効力を失う(同条2項)。",
    "取引の結了。免許が失効した場合などは、元業者や一般承継人は、締結した契約の取引を結了する範囲で、宅建業者とみなされる(76条)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者について破産手続開始の決定があった場合には、その破産管財人が、その日から30日以内に、免許を受けた国土交通大臣又は都道府県知事に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "破産の届出は、破産管財人がするから", correct: true },
        { text: "代表する役員が届け出るから", correct: false },
        { text: "破産は、届出の対象ではないから", correct: false },
      ],
      explanation:
        "その通り(11条1項3号)。",
    },
    {
      segments: [
        "法人である宅地建物取引業者が合併及び破産以外の理由により解散した場合には、清算人が届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "解散の届出は、清算人がするから", correct: true },
        { text: "代表者であった役員が届け出るから", correct: false },
        { text: "解散は、届出が不要だから", correct: false },
      ],
      explanation:
        "その通り(11条1項4号)。",
    },
    {
      segments: [
        "宅地建物取引業者の免許が廃業の届出により効力を失った場合でも、その業者であった者は、締結した契約に基づく取引を結了する目的の範囲内では、なお宅地建物取引業者とみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "結了の範囲では、業者とみなされるから", correct: true },
        { text: "廃業すれば、締結済みの契約は当然に消えるから", correct: false },
        { text: "取引を続けるには、新しい免許が必要だから", correct: false },
      ],
      explanation:
        "その通り(76条)。",
    },
    {
      segments: [
        "法人が合併により消滅した場合の届出は、",
        "合併後に存続する法人の代表者が、30日以内にしなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "届け出るのは、消滅した法人の代表役員だった者だから", correct: true },
        { text: "合併の届出は、清算人がするから", correct: false },
        { text: "合併は、届出が不要だから", correct: false },
      ],
      explanation:
        "誤り。消滅した法人を代表する役員であった者です(11条1項2号)。",
    },
  ],
};
