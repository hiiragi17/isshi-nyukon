import type { Question } from "@/types";

/** q236 消費貸借(成立・書面・返還の時期・利息)(○3つ) */
export const shouhiTaishaku: Question = {
  id: "q236",
  topicId: "q236",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #636)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「#839の4問をtrueにして」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q236",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "消費貸借",
  law: "民法587条・587条の2・589条・591条",
  scenario:
    "AがBに金銭を貸す消費貸借に関する次の記述を判定せよ。",
  lesson: [
    "消費貸借は、原則として、借主が物を受け取って成立する(587条)。",
    "書面でする消費貸借は、合意だけで成立する。借主は受け取るまで解除できる(587条の2)。",
    "利息は特約がなければ請求できない。特約があれば受け取った日から(589条)。",
    "借主はいつでも返還できる(591条2項)。",
  ],
  choices: [
    {
      segments: [
        "書面によらない金銭の消費貸借は、",
        "借主Bが貸主Aから金銭を受け取ることによって、",
        "その効力を生ずる。",
      ],
      correct: true,
      reasons: [
        {
          text: "消費貸借は、返還を約して相手方から物を受け取ることで効力を生ずるから",
          correct: true,
        },
        {
          text: "消費貸借は、口頭の合意だけで効力を生ずるから",
          correct: false,
        },
        {
          text: "消費貸借は、必ず書面を作らなければ効力を生じないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。書面がなければ、お金を受け取った時に成立します(民法587条)。",
    },
    {
      segments: [
        "書面でする消費貸借では、",
        "借主Bは、金銭を受け取るまで、",
        "契約の解除をすることができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "書面でする消費貸借の借主は、物を受け取るまで解除できると定められているから",
          correct: true,
        },
        {
          text: "書面でする消費貸借は、当事者の双方が合意しなければ解除できないから",
          correct: false,
        },
        {
          text: "書面でする消費貸借の解除は、貸主だけができるから",
          correct: false,
        },
      ],
      explanation:
        "その通り。受け取る前なら解除できます。貸主に損害があれば賠償します(民法587条の2第2項)。",
    },
    {
      segments: [
        "返還の時期を定めなかった場合、借主Bは、",
        "貸主Aが相当の期間を定めて催告するまで、",
        "返還をすることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "借主は、返還の時期の定めがあってもなくても、いつでも返還できるから",
          correct: true,
        },
        {
          text: "返還の時期を定めないときは、貸主の催告があって初めて返せるから",
          correct: false,
        },
        {
          text: "返還の時期を定めないときは、借りた日から1年後にしか返せないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。借主はいつでも返せます。相当の期間を定めた催告は、貸主が返還を求めるときの手段です(民法591条1項・2項)。",
    },
    {
      segments: [
        "利息の特約がある場合、貸主Aは、",
        "借主Bが金銭を受け取った日以後の",
        "利息を請求することができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "利息の特約があるときは、借主が物を受け取った日以後の利息を請求できるから",
          correct: true,
        },
        {
          text: "利息は、契約を結んだ日から請求できると定められているから",
          correct: false,
        },
        {
          text: "利息は、返還の催告をした日からしか請求できないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。利息がつくのは、受け取った日からです(民法589条2項)。",
    },
  ],
};
