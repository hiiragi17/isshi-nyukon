import type { Question } from "@/types";

/** q245 営業保証金の取戻しと公告(○1つ) */
export const eigyouHoshoukin3: Question = {
  id: "q245",
  topicId: "q31",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #849)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「5問を true にする」で verified: true にした。人は原文を確認していない。記録は docs/verification/gyoho-verification.md の q245",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "宅建業法",
  topic: "営業保証金",
  law: "宅建業法30条",
  scenario:
    "宅地建物取引業者Aの営業保証金の取戻しに関する次の記述を判定せよ。",
  lesson: [
    "取戻しは、原則として、6か月を下らない期間を定めた公告をして、申出がなかった場合にできる。",
    "事由が発生した時から10年を経過したときや、保管替えできず新たに供託した場合の移転前の供託分は、公告がいらない。",
    "免許の取消しを受けても、営業保証金は取り戻せる。",
  ],
  choices: [
    {
      segments: [
        "Aが一部の事務所を廃止して営業保証金の額が政令で定める額を超えた場合、",
        "超過額を取り戻すには、原則として、6か月を下らない一定期間内に申し出るべき旨の公告をしなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "超過額の取戻しにも、公告の手続が必要だから",
          correct: true,
        },
        {
          text: "超過額は、廃止の日から当然に返されるから",
          correct: false,
        },
        {
          text: "公告は、免許がなくなったときだけ必要だから",
          correct: false,
        },
      ],
      explanation:
        "その通り。事務所を減らして余った分も、原則は公告してから取り戻します(30条2項)。",
    },
    {
      segments: [
        "取戻しの公告で定める、申出をすべき期間は、",
        "3か月を下らない一定期間でなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "期間は、6か月を下らないものと定められているから",
          correct: true,
        },
        {
          text: "期間は、1か月を下らないものと定められているから",
          correct: false,
        },
        {
          text: "期間の定めはなく、Aが自由に決められるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。6か月以上の期間を定めます(30条2項)。",
    },
    {
      segments: [
        "Aが業務停止処分に違反して免許を取り消された場合、",
        "Aは、供託した営業保証金を取り戻すことができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "66条による免許の取消しも、取戻しができる事由だから",
          correct: true,
        },
        {
          text: "免許を取り消された者は、営業保証金を放棄したとみなされるから",
          correct: false,
        },
        {
          text: "取戻しができるのは、廃業を届け出たときだけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。監督処分で免許を取り消されても、取り戻せます(30条1項)。",
    },
    {
      segments: [
        "Aが主たる事務所の移転に伴い移転後の最寄りの供託所に新たに供託した場合、",
        "移転前の供託所の営業保証金を取り戻すには、公告をしなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "この場合の取戻しは、公告の対象から除かれているから",
          correct: true,
        },
        {
          text: "移転前の営業保証金は、取り戻すことができないから",
          correct: false,
        },
        {
          text: "公告に代えて、免許権者の承認を受ける必要があるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。二重に供託した移転前の分は、公告なしで取り戻せます(30条2項)。",
    },
  ],
};
