import type { Question } from "@/types";

/** q238 農地の抵当権・質権と転用目的の取得(○1つ) */
export const nochiHou5: Question = {
  id: "q238",
  topicId: "q24",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #635)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「#839の4問をtrueにして」で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q238",
  },
  lawVersion: {
    revisionId: "327AC0000000229_20250601_504AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2025-06-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日と基準日が一致しないので checked。",
  },
  category: "法令上の制限",
  topic: "農地法",
  law: "農地法3条1項・5条1項・5条2項6号",
  scenario:
    "農地法に関する次の記述を判定せよ。",
  lesson: [
    "3条の許可がいるのは、所有権の移転や、使い収益する権利の設定・移転。抵当権は含まれない。質権は含まれる(3条1項)。",
    "届出で足りるのは市街化区域内の農地だけ(5条1項6号)。",
    "一時的な利用のために所有権を取得する転用は、5条の許可を受けられない(5条2項6号)。",
  ],
  choices: [
    {
      segments: [
        "農地に抵当権を設定する場合には、",
        "農地法3条の許可を",
        "受ける必要はない。",
      ],
      correct: true,
      reasons: [
        {
          text: "3条の許可の対象は所有権の移転と使用収益する権利の設定などで、抵当権は含まれないから",
          correct: true,
        },
        {
          text: "抵当権は所有権の移転と同じ扱いになるから",
          correct: false,
        },
        {
          text: "農地には抵当権を設定することがそもそもできないから",
          correct: false,
        },
      ],
      explanation:
        "その通り。抵当権を設定しても、耕す人は変わりません(農地法3条1項)。",
    },
    {
      segments: [
        "農地に質権を設定する場合には、",
        "農地法3条の許可を",
        "受ける必要はない。",
      ],
      correct: false,
      wrongIndex: 2,
      reasons: [
        {
          text: "質権の設定は、3条の許可の対象に挙げられているから",
          correct: true,
        },
        {
          text: "質権は担保なので、抵当権と同じく対象外だから",
          correct: false,
        },
        {
          text: "質権の設定は、届出だけで足りるとされているから",
          correct: false,
        },
      ],
      explanation:
        "誤り。質権は土地を預かって使うことがあるので、許可がいります(農地法3条1項)。",
    },
    {
      segments: [
        "農地を住宅用地にするために買う場合、",
        "市街化区域外の農地であっても、あらかじめ農業委員会に届け出れば、",
        "5条の許可を受ける必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "届出で許可がいらなくなるのは、市街化区域内の農地だけだから",
          correct: true,
        },
        {
          text: "市街化区域外の農地も、届出だけで転用目的の取得ができるから",
          correct: false,
        },
        {
          text: "市街化区域外の農地の転用目的の取得には、許可も届出もいらないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。市街化区域の外では、届出では足りません。都道府県知事等の5条の許可がいります(農地法5条1項)。",
    },
    {
      segments: [
        "仮設の工作物を置くような一時的な利用のために農地の所有権を取得する場合でも、",
        "5条の許可を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "一時的な利用のために所有権を取得する場合は、許可をすることができないと定められているから",
          correct: true,
        },
        {
          text: "一時的な利用であれば、所有権の取得でも必ず許可されるから",
          correct: false,
        },
        {
          text: "一時的な利用であれば、そもそも5条の対象にならないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。一時的に使うだけなら、所有権の取得は許可されません(農地法5条2項6号)。",
    },
  ],
};
