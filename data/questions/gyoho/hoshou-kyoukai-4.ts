import type { Question } from "@/types";

/** q246 保証協会の苦情の解決と業務(○3つ) */
export const hoshouKyoukai4: Question = {
  id: "q246",
  topicId: "q32",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #850)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「5問を true にする」で verified: true にした。人は原文を確認していない。記録は docs/verification/gyoho-verification.md の q246",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "宅建業法",
  topic: "保証協会",
  law: "宅建業法64条の3・64条の5・64条の6",
  scenario:
    "宅地建物取引業保証協会の業務に関する次の記述を判定せよ。",
  lesson: [
    "必ず行う業務は、苦情の解決・研修・弁済業務の3つ。",
    "苦情の申出を受けたら、助言し、事情を調べ、社員に通知して処理を求める。申出と結果は社員に周知する。",
    "一般保証業務と手付金等保管事業は、行うことができる業務。",
  ],
  choices: [
    {
      segments: [
        "保証協会は、社員の取引の相手方等から苦情の解決の申出があったときは、",
        "相談に応じて必要な助言をし、事情を調査するとともに、社員に苦情の内容を通知して迅速な処理を求めなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "苦情の解決は、保証協会が行わなければならない業務だから",
          correct: true,
        },
        {
          text: "苦情の解決は、免許権者だけが行うから",
          correct: false,
        },
        {
          text: "保証協会は、社員への通知をしてはならないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。助言・調査・社員への通知まで行います(64条の5第1項)。",
    },
    {
      segments: [
        "保証協会は、苦情の解決の申出と、",
        "その解決の結果について、社員に周知させなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "申出と解決の結果は、社員に知らせる義務があるから",
          correct: true,
        },
        {
          text: "苦情の内容は、当事者以外に知らせてはならないから",
          correct: false,
        },
        {
          text: "周知は、国土交通大臣が命じた場合に限られるから",
          correct: false,
        },
      ],
      explanation:
        "その通り。ほかの社員にも知らせます(64条の5第4項)。",
    },
    {
      segments: [
        "宅地建物取引業に従事し、又は従事しようとする者に対する研修は、",
        "保証協会が任意に行う業務であり、実施しないこともできる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "研修は、保証協会が必ず行う業務だから",
          correct: true,
        },
        {
          text: "研修は、保証協会が行ってはならないから",
          correct: false,
        },
        {
          text: "研修は、都道府県知事だけが行うから",
          correct: false,
        },
      ],
      explanation:
        "誤り。研修は必ず行う業務です(64条の3第1項・64条の6)。",
    },
    {
      segments: [
        "保証協会は、社員との契約により、",
        "社員が受領した支払金や預り金の返還債務などを連帯して保証する業務を行うことができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "一般保証業務は、行うことができる業務とされているから",
          correct: true,
        },
        {
          text: "保証協会は、弁済業務以外に保証をしてはならないから",
          correct: false,
        },
        {
          text: "この保証は、すべての社員に必ず付けるものだから",
          correct: false,
        },
      ],
      explanation:
        "その通り。一般保証業務です。任意の業務です(64条の3第2項1号)。",
    },
  ],
};
