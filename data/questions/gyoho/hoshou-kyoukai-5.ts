import type { Question } from "@/types";

/** q247 弁済業務の認証と納付の期限(○1つ) */
export const hoshouKyoukai5: Question = {
  id: "q247",
  topicId: "q32",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #851)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「5問を true にする」で verified: true にした。人は原文を確認していない。記録は docs/verification/gyoho-verification.md の q247",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "宅建業法",
  topic: "保証協会",
  law: "宅建業法64条の8・64条の10・64条の11・64条の12",
  scenario:
    "宅地建物取引業保証協会の弁済業務に関する次の記述を判定せよ。",
  lesson: [
    "弁済を受けるには、保証協会の認証が必要。",
    "還付充当金は通知から2週間以内、特別弁済業務保証金分担金は通知から1か月以内。どちらも納付しないと社員の地位を失う。",
    "6か月以上の公告が必要なのは、社員が地位を失ったとき。",
  ],
  choices: [
    {
      segments: [
        "弁済業務保証金から弁済を受けようとする者は、",
        "弁済を受けることができる額について、国土交通大臣の認証を受けなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "認証をするのは、保証協会だから",
          correct: true,
        },
        {
          text: "認証をするのは、供託所だから",
          correct: false,
        },
        {
          text: "認証の手続はなく、直接供託所に請求できるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。認証を受ける相手は保証協会です(64条の8第2項)。",
    },
    {
      segments: [
        "還付充当金を納付すべき旨の通知を受けた社員が、",
        "通知を受けた日から2週間以内に納付しないときは、社員の地位を失う。",
      ],
      correct: true,
      reasons: [
        {
          text: "期限内に納付しないと、社員の地位を失うと定められているから",
          correct: true,
        },
        {
          text: "納付の期限は1か月だから",
          correct: false,
        },
        {
          text: "納付しなくても、督促を受けるまでは地位を失わないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。期限は2週間です(64条の10第2項・第3項)。",
    },
    {
      segments: [
        "特別弁済業務保証金分担金を納付すべき旨の通知を受けた社員は、",
        "通知を受けた日から2週間以内に納付しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "特別弁済業務保証金分担金の期限は、通知を受けた日から1か月以内だから",
          correct: true,
        },
        {
          text: "特別弁済業務保証金分担金の期限は、通知を受けた日から1週間以内だから",
          correct: false,
        },
        {
          text: "特別弁済業務保証金分担金は、納付が任意だから",
          correct: false,
        },
      ],
      explanation:
        "誤り。こちらは1か月以内です(64条の12第4項)。",
    },
    {
      segments: [
        "社員が一部の事務所を廃止した場合、保証協会は、",
        "6か月を下らない期間を定めた公告をした後でなければ、超過額の分担金を社員に返還できない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "公告が必要なのは、社員が地位を失ったときだから",
          correct: true,
        },
        {
          text: "一部の事務所を廃止しても、分担金は返還されないから",
          correct: false,
        },
        {
          text: "公告の期間は、1か月を下らなければよいから",
          correct: false,
        },
      ],
      explanation:
        "誤り。事務所の一部廃止では公告はいりません(64条の11第4項)。",
    },
  ],
};
