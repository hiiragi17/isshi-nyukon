import type { Question } from "@/types";

/** q503 広告規制(賃貸・違反と監督)(宅建業法32条・33条・65条・81条)。Issue #1096 */
export const chintaiKoukoku4: Question = {
  id: "q503",
  topicId: "q11",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q503 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "広告規制(賃貸・違反と監督)",
  law: "宅建業法32条・33条・65条・81条",
  scenario:
    "宅地建物取引業者Aが建物の貸借の媒介に関する広告をする場合について、次の記述を判定せよ。",
  lesson: [
    "誇大広告と開始時期。借賃などの額や支払方法も、著しく事実に相違する表示などをしてはならない(32条)。工事完了前は、必要な建築確認などの後でなければ、貸借の業務の広告もできない(33条)。",
    "違反の効果。32条違反は6月以下の拘禁刑か100万円以下の罰金、または併科(81条1号)。業務停止の対象にもなる(65条2項)。",
  ],
  choices: [
    {
      segments: [
        "借賃の支払方法について、実際のものよりも著しく有利であると人を誤認させる表示をすることは、禁止される。",
      ],
      correct: true,
      reasons: [
        { text: "対価の支払方法も、誇大広告の対象だから", correct: true },
        { text: "支払方法は、広告の規制の対象外だから", correct: false },
        { text: "禁止されるのは、売買の代金だけだから", correct: false },
      ],
      explanation:
        "その通り(32条)。",
    },
    {
      segments: [
        "Aが誇大広告の禁止に違反した場合、6月以下の拘禁刑若しくは100万円以下の罰金に処され、又は併科されることがある。",
      ],
      correct: true,
      reasons: [
        { text: "誇大広告には、罰則があるから", correct: true },
        { text: "誇大広告には、罰則がないから", correct: false },
        { text: "罰則があるのは、媒介が成立した場合だけだから", correct: false },
      ],
      explanation:
        "その通り(81条1号)。",
    },
    {
      segments: [
        "Aが誇大広告の禁止に違反したときは、国土交通大臣又は都道府県知事は、Aに対し、1年以内の期間を定めて、業務の全部又は一部の停止を命ずることができる。",
      ],
      correct: true,
      reasons: [
        { text: "32条違反は、業務停止の事由だから", correct: true },
        { text: "業務停止は、重要事項の説明違反だけが対象だから", correct: false },
        { text: "広告の違反は、指示処分しかできないから", correct: false },
      ],
      explanation:
        "その通り(65条2項2号)。",
    },
    {
      segments: [
        "工事の完了前の建物について、必要な建築確認がない段階でも、",
        "Aは、その建物の貸借の媒介に関する広告をすることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "確認の前は、貸借の広告もできないから", correct: true },
        { text: "広告の開始時期の制限は、売買だけだから", correct: false },
        { text: "広告は、いつでも自由にできるから", correct: false },
      ],
      explanation:
        "誤り。広告できません(33条)。",
    },
  ],
};
