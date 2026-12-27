import type { Question } from "@/types";

/** q284 組合の出資・業務・債権者・脱退(○1つ) */
export const kumiai: Question = {
  id: "q284",
  topicId: "q284",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #895)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「Trueにしてレビュー通ったらマージして」(別セッション経由)で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q284",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "組合",
  law: "民法667条・670条・675条・678条",
  scenario: "A・B・Cは、出資をして共同の事業を営む組合契約を結んだ。次の記述を判定せよ。",
  lesson: [
    "組合契約は、各当事者が出資して共同の事業を営むと約束すれば成立する。出資は労務でもよい。",
    "業務は、原則として組合員の過半数で決め、各組合員が行う。業務執行者に任せることもできる。",
    "組合の債権者は、組合財産に権利を行使できるほか、各組合員にも、損失分担の割合か等しい割合で行使できる。債権者が債権の発生時に損失分担の割合を知っていたときは、その割合による。",
    "存続期間を定めた組合でも、やむを得ない事由があれば脱退できる。",
  ],
  choices: [
    {
      segments: [
        "組合契約の出資は、",
        "労務を目的とすることもできる。",
      ],
      correct: true,
      reasons: [
        {
          text: "出資は、労務でもよいと定められているから",
          correct: true,
        },
        {
          text: "出資は、金銭に限られるから",
          correct: false,
        },
        {
          text: "出資は、不動産か金銭に限られるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(667条2項)。",
    },
    {
      segments: [
        "業務執行者を置いていないこの組合の業務は、",
        "A・B・Cの全員の同意がなければ決定することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "組合の業務は、組合員の過半数で決められるから",
          correct: true,
        },
        {
          text: "組合の業務は、出資が一番多い人が決めるから",
          correct: false,
        },
        {
          text: "組合の業務は、裁判所が決めるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。過半数で決定できます(670条1項)。",
    },
    {
      segments: [
        "この組合の債権者は、",
        "組合財産について、権利を行使することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "組合の債権者は、組合財産に権利を行使できるから",
          correct: true,
        },
        {
          text: "債権者が請求できるのは、代表の組合員だけだから",
          correct: false,
        },
        {
          text: "組合の債務は、誰にも請求できないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。組合財産に行使できます(675条1項)。",
    },
    {
      segments: [
        "組合の存続期間を定めた場合は、各組合員は、",
        "やむを得ない事由があっても脱退することができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "存続期間を定めても、やむを得ない事由があれば脱退できるから",
          correct: true,
        },
        {
          text: "脱退は、どんな場合もいつでも自由にできるから",
          correct: false,
        },
        {
          text: "脱退には、組合の解散が必要だから",
          correct: false,
        },
      ],
      explanation:
        "誤り。脱退できます(678条2項)。",
    },
  ],
};
