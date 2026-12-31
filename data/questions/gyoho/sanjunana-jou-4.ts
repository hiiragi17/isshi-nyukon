import type { Question } from "@/types";

/** q548 37条書面(記載事項と記名・交付先)(宅地建物取引業法37条)。Issue #1096 */
export const sanjunanaJou4: Question = {
  id: "q548",
  topicId: "q13",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q548 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "37条書面(記載事項と記名・交付先)",
  law: "宅地建物取引業法37条",
  scenario:
    "宅地建物取引業者Aが37条書面を交付する場合について、次の記述を判定せよ。",
  lesson: [
    "交付先。自ら当事者なら相手方、代理なら相手方と依頼者、媒介なら各当事者(37条1項)。貸借の代理・媒介も同様の交付が必要(2項)。",
    "記名と記載事項。書面には宅建士に記名させる(3項)。租税公課の負担の定めは、定めがあれば記載(1項12号)。貸借の書面の記載事項に移転登記の申請の時期はない(2項)。",
  ],
  choices: [
    {
      segments: [
        "Aが宅地の売買の媒介により契約を成立させたときは、当該契約の各当事者に、37条書面を交付しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "媒介では各当事者に交付するから", correct: true },
        { text: "依頼者だけに交付するから", correct: false },
        { text: "買主だけに交付するから", correct: false },
      ],
      explanation:
        "その通り(37条1項)。",
    },
    {
      segments: [
        "Aは、37条書面を作成したときは、宅地建物取引士をして、当該書面に記名させなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "宅建士の記名が必要だから", correct: true },
        { text: "代表者の記名が必要だから", correct: false },
        { text: "記名は不要だから", correct: false },
      ],
      explanation:
        "その通り(37条3項)。",
    },
    {
      segments: [
        "宅地の売買において、当該宅地に係る租税その他の公課の負担に関する定めがあるときは、Aは、その内容を37条書面に記載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "定めがあれば記載するから", correct: true },
        { text: "定めがあっても記載しないから", correct: false },
        { text: "重要事項説明だけで足りるから", correct: false },
      ],
      explanation:
        "その通り(37条1項12号)。",
    },
    {
      segments: [
        "Aが建物の貸借の媒介をする場合の37条書面には、",
        "当該建物の引渡しの時期を記載する必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "引渡しの時期は貸借でも記載事項だから", correct: true },
        { text: "貸借では引渡しは関係ないから", correct: false },
        { text: "重要事項説明で足りるから", correct: false },
      ],
      explanation:
        "誤り。貸借でも引渡しの時期は記載事項です(37条2項1号・1項4号)。",
    },
  ],
};
