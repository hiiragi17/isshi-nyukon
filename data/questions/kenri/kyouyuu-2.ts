import type { Question } from "@/types";

/** q322 共有物の使用・保存・変更(○3つ) */
export const kyouyuu2: Question = {
  id: "q322",
  topicId: "q45",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #942)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにして」で verified: true にした。人は原文を確認していない。記録は docs/verification/kenri-verification.md の q322",
  },
  lawVersion: {
    revisionId: "129AC0000000089_20260401_506AC0000000033",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "権利関係(民法)",
  topic: "共有",
  law: "民法249条・251条・252条・256条",
  scenario: "A・B・Cが、各3分の1の持分で建物を共有している。次の記述を判定せよ。",
  lesson: [
    "持分を超えて使用する共有者は、別段の合意がなければ対価を償還する。",
    "保存行為は、各共有者が単独でできる。",
    "原則として、著しい変更には全員の同意が必要で、軽微な変更は持分の価格の過半数で決める。所在不明の共有者がいるときの裁判や、使用中の共有者に特別の影響があるときの承諾という定めもある。",
    "5年を超えない期間の不分割の契約ができる。",
  ],
  choices: [
    {
      segments: [
        "建物を使用するAは、別段の合意がある場合を除き、B及びCに対し、",
        "自己の持分を超える使用の対価を償還する義務を負う。",
      ],
      correct: true,
      reasons: [
        {
          text: "持分を超える使用の対価は、他の共有者に償還するから",
          correct: true,
        },
        {
          text: "共有者は建物全部を使えるので、対価は一切いらないから",
          correct: false,
        },
        {
          text: "対価を償還するのは、他の共有者が請求した月の分だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り(249条2項)。",
    },
    {
      segments: [
        "建物の保存行為は、",
        "Aが、B及びCの同意を得ないで単独ですることができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "保存行為は、各共有者が単独でできるから",
          correct: true,
        },
        {
          text: "保存行為にも、持分の過半数の同意が必要だから",
          correct: false,
        },
        {
          text: "保存行為にも、共有者全員の同意が必要だから",
          correct: false,
        },
      ],
      explanation:
        "その通り(252条5項)。",
    },
    {
      segments: [
        "A・B・Cは、",
        "5年を超えない期間内は建物の分割をしない旨の契約をすることができる。",
      ],
      correct: true,
      reasons: [
        {
          text: "5年を超えない不分割の契約は、することができるから",
          correct: true,
        },
        {
          text: "共有物の分割を禁止する契約は、一切できないから",
          correct: false,
        },
        {
          text: "不分割の契約の期間は、1年が上限だから",
          correct: false,
        },
      ],
      explanation:
        "その通り(256条1項ただし書)。",
    },
    {
      segments: [
        "建物の形状又は効用の著しい変更を伴わない変更を加える場合であっても、",
        "A・B・C全員の同意が必要である。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "著しい変更を伴わない変更は、持分の価格の過半数で決められるから",
          correct: true,
        },
        {
          text: "どんな変更にも、共有者全員の同意が必要だから",
          correct: false,
        },
        {
          text: "著しい変更を伴わない変更は、各共有者が単独でできるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。原則として持分の価格の過半数で決します(251条1項・252条1項)。",
    },
  ],
};
