import type { Question } from "@/types";

/** q408 宅建業の免許(宅建業法5条・11条)。Issue #848 */
export const menkyo3: Question = {
  id: "q408",
  topicId: "q15",
  addedAt: "2026-12-29",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-29 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「tureにして」(true にする指示)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q408 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "宅建業の免許",
  law: "宅建業法5条・11条",
  scenario:
    "宅地建物取引業の免許の基準と、廃業等の届出に関する次の記述を判定せよ。",
  lesson: [
    "免許の基準。拘禁刑以上の刑の執行を終わり5年を経過しない者や、暴力団員でなくなった日から5年を経過しない者は、免許を受けられない(5条1項5号・7号)。",
    "廃業等の届出。死亡は相続人が知った日から30日以内。破産手続開始の決定は破産管財人が30日以内(11条1項)。",
  ],
  choices: [
    {
      segments: [
        "拘禁刑以上の刑に処せられ、その刑の執行を終わった日から5年を経過しない者は、免許を受けることができない。",
      ],
      correct: true,
      reasons: [
        { text: "執行終了から5年は欠格だから", correct: true },
        { text: "拘禁刑でも、罪名によっては欠格にならないから", correct: false },
        { text: "執行が終われば、直ちに免許を受けられるから", correct: false },
      ],
      explanation:
        "その通り。罪名は問いません(5条1項5号)。",
    },
    {
      segments: [
        "暴力団員であった者は、暴力団員でなくなった日から",
        "3年を経過すれば、免許を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "経過が必要な期間は5年だから", correct: true },
        { text: "1年を経過すれば受けられるから", correct: false },
        { text: "一度でも暴力団員なら、生涯受けられないから", correct: false },
      ],
      explanation:
        "誤り。必要なのは5年です(5条1項7号)。",
    },
    {
      segments: [
        "個人の宅建業者が死亡した場合、その相続人は、",
        "死亡の日から30日以内に届け出なければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "届出の期限は、死亡を知った日から30日以内だから", correct: true },
        { text: "相続人には、届出の義務がないから", correct: false },
        { text: "期限は60日以内だから", correct: false },
      ],
      explanation:
        "誤り。起算は「死亡の事実を知った日」です(11条1項1号)。",
    },
    {
      segments: [
        "宅建業者である法人について破産手続開始の決定があった場合、",
        "その法人の清算人が、30日以内に届け出なければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "届出をするのは破産管財人だから", correct: true },
        { text: "届出をするのは代表役員だったから", correct: false },
        { text: "破産の場合は届出が不要だから", correct: false },
      ],
      explanation:
        "誤り。破産の場合は破産管財人が届け出ます(11条1項3号)。",
    },
  ],
};
