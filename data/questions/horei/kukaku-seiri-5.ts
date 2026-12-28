import type { Question } from "@/types";

/** q239 土地区画整理組合の組合員と賦課金(○3つ) */
export const kukakuSeiri5: Question = {
  id: "q239",
  topicId: "q50",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #635)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「#839の4問をtrueにして」で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q239",
  },
  lawVersion: {
    revisionId: "329AC0000000119_20250601_504AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2025-06-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日と基準日が一致しないので checked。",
  },
  category: "法令上の制限",
  topic: "土地区画整理法",
  law: "土地区画整理法25条1項・26条1項・40条1項・3項",
  scenario:
    "土地区画整理組合が施行する土地区画整理事業に関する次の記述を判定せよ。",
  lesson: [
    "組合員は、施行地区内の宅地の所有者と借地権者の全員(25条1項)。",
    "所有権や借地権を引き継いだ人に、組合員の権利義務が移る(26条1項)。",
    "組合は、参加組合員以外の組合員から賦課金を取れる。組合員は相殺で対抗できない(40条)。",
  ],
  choices: [
    {
      segments: [
        "施行地区内の建物を借りているだけで、宅地の所有権も借地権も持たない者は、",
        "その組合の組合員と",
        "ならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "組合員となるのは、施行地区内の宅地の所有権又は借地権を持つ者だから",
          correct: true,
        },
        {
          text: "建物の賃借人も、希望しなくても全員が組合員となるから",
          correct: false,
        },
        {
          text: "建物の賃借人は、申し出れば当然に組合員となるから",
          correct: false,
        },
      ],
      explanation:
        "その通り。建物を借りているだけの人は組合員になりません(土地区画整理法25条1項)。",
    },
    {
      segments: [
        "組合員から施行地区内の宅地の所有権を承継した者がある場合、",
        "その所有権について組合員が組合に対して有する権利義務は、",
        "承継した者に移転する。",
      ],
      correct: true,
      reasons: [
        {
          text: "所有権又は借地権を承継した者に、組合に対する権利義務が移転すると定められているから",
          correct: true,
        },
        {
          text: "権利義務は、組合の認可がなければ移転しないから",
          correct: false,
        },
        {
          text: "権利義務は、元の組合員に残ると定められているから",
          correct: false,
        },
      ],
      explanation:
        "その通り。宅地を引き継いだ人が、組合での立場も引き継ぎます(土地区画整理法26条1項)。",
    },
    {
      segments: [
        "組合は、事業の経費に充てるため、",
        "参加組合員以外の組合員に対して、",
        "賦課金を賦課徴収することができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "組合は、参加組合員以外の組合員から賦課金として金銭を賦課徴収できるから",
          correct: true,
        },
        {
          text: "組合は、経費を組合員から集めることができないから",
          correct: false,
        },
        {
          text: "賦課金は、参加組合員からだけ徴収するとされているから",
          correct: false,
        },
      ],
      explanation:
        "その通り。事業の費用を組合員から集められます(土地区画整理法40条1項)。",
    },
    {
      segments: [
        "組合員は、組合に対して債権を有する場合には、",
        "賦課金の納付について、",
        "相殺をもって組合に対抗することができる。",
      ],
      correct: false,
      wrongIndex: 2,
      reasons: [
        {
          text: "組合員は、賦課金の納付について相殺で組合に対抗できないと定められているから",
          correct: true,
        },
        {
          text: "組合に債権があれば、民法の原則どおり相殺できるから",
          correct: false,
        },
        {
          text: "相殺は、総会の同意があれば当然にできるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。賦課金の納付は、相殺で組合に対抗できません(土地区画整理法40条3項)。",
    },
  ],
};
