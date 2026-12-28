import type { Question } from "@/types";

/** q301 不当表示に対する措置命令と課徴金(○3つ) */
export const keihinSochi: Question = {
  id: "q301",
  topicId: "q57",
  addedAt: "2026-12-27",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #916)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「いっしそのように続けて」(別セッションのカードで許可された「#920 を確認して true にし、レビューが通ったらマージ」)で verified: true にした。人は原文を確認していない。記録は docs/verification/zei-verification.md の q301",
  },
  lawVersion: {
    revisionId: "337AC0000000134_20250601_504AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2025-06-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日と基準日が一致しないので checked。",
  },
  category: "税・その他",
  topic: "景品表示法",
  law: "不当景品類及び不当表示防止法5条・7条・8条",
  scenario: "不当景品類及び不当表示防止法(景品表示法)に関する次の記述を判定せよ。",
  lesson: [
    "不当表示などには、内閣総理大臣が、差止めや再発防止などを命じる(措置命令)。",
    "措置命令は、違反行為がすでになくなっていても出せる。",
    "優良誤認かを判断するため、期間を定めて合理的な根拠の資料を求めることができる。出さなければ、措置命令では優良誤認の表示とみなす。",
    "課徴金は、優良誤認と有利誤認の表示が対象で、内閣総理大臣の指定する不当表示(5条3号)は対象外。",
  ],
  choices: [
    {
      segments: [
        "内閣総理大臣は、景品表示法5条の規定に違反する表示をした事業者に対し、",
        "その行為の差止めや再発防止に必要な事項などを命ずることができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "違反行為には、措置命令を出すことができるから",
          correct: true,
        },
        {
          text: "不当表示には、行政指導しかできないから",
          correct: false,
        },
        {
          text: "差止めを命じられるのは、裁判所だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り(7条1項)。",
    },
    {
      segments: [
        "景品表示法に違反する行為がすでになくなっている場合でも、",
        "内閣総理大臣は、違反行為をした事業者に対して措置命令をすることができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "措置命令は、違反行為がなくなった後でもできるから",
          correct: true,
        },
        {
          text: "措置命令は、違反が続いている間しかできないから",
          correct: false,
        },
        {
          text: "違反をやめれば、命令の対象から外れるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(7条1項)。",
    },
    {
      segments: [
        "内閣総理大臣は、措置命令に関し、表示が優良誤認に当たるか判断するため必要があるときは、",
        "事業者に、期間を定めて、表示の裏付けとなる合理的な根拠を示す資料の提出を求めることができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "根拠の資料の提出を、期間を定めて求められるから",
          correct: true,
        },
        {
          text: "資料の提出を求めるには、裁判所の命令が必要だから",
          correct: false,
        },
        {
          text: "立証はすべて行政側がするので、求められないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(7条2項)。",
    },
    {
      segments: [
        "内閣総理大臣が指定する不当表示(景品表示法5条3号に該当する表示)をした場合も、",
        "課徴金納付命令の対象となる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "課徴金の対象から、5条3号の表示は除かれているから",
          correct: true,
        },
        {
          text: "5条のすべての違反が、課徴金の対象だから",
          correct: false,
        },
        {
          text: "5条3号の違反には、措置命令もできないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。5条3号の表示は課徴金の対象外です(8条1項)。",
    },
  ],
};
