import type { Question } from "@/types";

/** q293 地上権の放棄・工作物の収去と買取り・区分地上権(○3つ) */
export const chijouken: Question = {
  id: "q293",
  topicId: "q293",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #906)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「かくにんしてtrueにして」(別セッション経由)で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q293",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "地上権",
  law: "民法265条・268条・269条・269条の2・369条",
  scenario: "地上権について、次の記述を判定せよ。",
  lesson: [
    "地上権は、他人の土地で工作物や竹木を持つために、その土地を使う権利。",
    "存続期間を定めず、別の慣習もないときは、いつでも放棄できる。地代があるときは、1年前の予告か、1年分の地代の支払が必要。",
    "権利が消えるときは、原状に戻して工作物などを収去できる。所有者が時価相当額を提供して買い取ると通知したら、正当な理由がなければ拒めない。",
    "地下や空間の上下の範囲を定めて、地上権を設定できる。",
    "地上権も、抵当権の目的にできる。",
  ],
  choices: [
    {
      segments: [
        "地下または空間は、工作物を所有するため、",
        "上下の範囲を定めて地上権の目的とすることができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "範囲を区切った地上権が認められているから",
          correct: true,
        },
        {
          text: "地上権は、土地の全体にしか設定できないから",
          correct: false,
        },
        {
          text: "地下には、地役権しか設定できないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(269条の2第1項)。",
    },
    {
      segments: [
        "地上権者は、",
        "その地上権を目的として抵当権を設定することができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "地上権は、抵当権の目的にできるから",
          correct: true,
        },
        {
          text: "抵当権の目的は、所有権だけだから",
          correct: false,
        },
        {
          text: "地上権の抵当権は、登記できないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(369条2項)。",
    },
    {
      segments: [
        "地上権の消滅の時に、土地の所有者が時価相当額を提供して工作物を買い取ると通知したときは、",
        "地上権者は、正当な理由がなければ、これを拒めない。",
      ],
      correct: true,
      reasons: [
        {
          text: "時価相当額を提供した買取りの通知は、正当な理由がなければ拒めないから",
          correct: true,
        },
        {
          text: "地上権者は、いつでも自由に拒めるから",
          correct: false,
        },
        {
          text: "工作物は、当然に所有者のものになるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(269条1項ただし書)。",
    },
    {
      segments: [
        "地代を支払う地上権で存続期間を定めなかった場合、別段の慣習がなければ、地上権者は、",
        "予告も地代の支払もせずに、直ちに放棄できる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "地代があるときは、1年前の予告か1年分の地代の支払が必要だから",
          correct: true,
        },
        {
          text: "地上権は、いつでも無条件に放棄できるから",
          correct: false,
        },
        {
          text: "存続期間の定めがない地上権は、放棄できないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。予告か支払が必要です(268条1項ただし書)。",
    },
  ],
};
