import type { Question } from "@/types";

/** q253 農地の届出・賃貸借の更新・違反転用(○1つ) */
export const nochiHou6: Question = {
  id: "q253",
  topicId: "q24",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #858)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認したらtrueにしていい」で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q253",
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
  law: "農地法3条の3・17条・51条・67条",
  scenario: "農地法に関する次の記述を判定せよ。",
  lesson: [
    "相続などで農地を取得したときは、許可は不要でも、農業委員会への届出が必要。",
    "期間の定めのある賃貸借は、期間内に更新しない旨の通知をしないと、原則として、同じ条件で更新したものとみなされる。",
    "違反転用は、命令に従わないと公表されることがある。法人には1億円以下の罰金。",
  ],
  choices: [
    {
      segments: [
        "相続により農地を取得した者は、3条の許可を受ける必要はないが、",
        "遅滞なく、その農地の存する市町村の農業委員会に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "相続による取得は、3条の許可は不要でも、届出の対象だから",
          correct: true,
        },
        {
          text: "相続は、許可も届出も不要だから",
          correct: false,
        },
        {
          text: "届出先は、都道府県知事だから",
          correct: false,
        },
      ],
      explanation:
        "その通り。許可はいりませんが、届出はいります(3条の3)。",
    },
    {
      segments: [
        "期間の定めがある農地の賃貸借は、",
        "更新しない旨の通知をしなくても、期間の満了により当然に終了する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "所定の期間内に通知をしないと、同じ条件で更新したとみなされるから",
          correct: true,
        },
        {
          text: "農地の賃貸借は、期間を定めることができないから",
          correct: false,
        },
        {
          text: "期間が満了すると、農業委員会が新しい条件を決めるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。黙っていると、原則として更新されます(17条)。",
    },
    {
      segments: [
        "違反転用をした者が、正当な理由なく原状回復の命令に期限までに従わなかった場合でも、",
        "知事等は、その旨や土地の地番を公表することはできない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "命令に従わないときは、公表することができるから",
          correct: true,
        },
        {
          text: "公表されるのは、罰金を支払わない場合だから",
          correct: false,
        },
        {
          text: "知事等は、命令を出すことしかできないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。従わないと、公表されることがあります(51条3項)。",
    },
    {
      segments: [
        "法人の従業者が、その法人の業務に関して無断で農地を転用した場合、",
        "法人に科される罰金は、300万円以下である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "法人には、1億円以下の罰金刑が科されるから",
          correct: true,
        },
        {
          text: "法人には罰金刑がなく、従業者だけが罰せられるから",
          correct: false,
        },
        {
          text: "法人に科される罰金は、50万円以下だから",
          correct: false,
        },
      ],
      explanation:
        "誤り。法人は1億円以下です。重くなります(67条1号)。",
    },
  ],
};
