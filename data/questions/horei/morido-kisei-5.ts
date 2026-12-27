import type { Question } from "@/types";

/** q250 盛土規制法の中間検査・定期報告・標識(○3つ) */
export const moridoKisei5: Question = {
  id: "q250",
  topicId: "q26",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #855)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認したらtrueにしていい」で verified: true にした。人は原文を確認していない。記録は docs/verification/horei-verification.md の q250",
  },
  lawVersion: {
    revisionId: "336AC0000000191_20250601_504AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2025-06-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日と基準日が一致しないので checked。",
  },
  category: "法令上の制限",
  topic: "盛土規制",
  law: "盛土規制法18条・19条・49条",
  scenario: "宅地造成及び特定盛土等規制法の宅地造成等工事規制区域内で、都道府県知事の許可を受けた工事に関する次の記述を判定せよ。",
  lesson: [
    "政令で定める規模の工事で特定工程があるときは、その工程を終えるたびに中間検査を申請する。",
    "特定工程の後の政令で定める工程の工事は、中間検査合格証の交付を受けるまでできない。",
    "政令で定める規模の工事は、期間ごとに実施の状況を定期報告する。許可を受けた工事主は標識を掲げる。",
  ],
  choices: [
    {
      segments: [
        "政令で定める規模の宅地造成で特定工程を含む工事について許可を受けた者は、",
        "当該特定工程に係る工事を終えたときは、その都度、知事の検査を申請しなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "特定工程を終えるたびに、中間検査の申請が必要だから",
          correct: true,
        },
        {
          text: "検査は、工事全体が完了したときに1回だけだから",
          correct: false,
        },
        {
          text: "中間検査は、知事が必要と認めた場合にだけ行うから",
          correct: false,
        },
      ],
      explanation:
        "その通り。完了検査とは別に、途中の検査があります(18条1項)。",
    },
    {
      segments: [
        "特定工程後の政令で定める工程に係る工事は、",
        "当該特定工程に係る中間検査合格証の交付を受けた後でなければ、することができない。",
      ],
      correct: true,
      reasons: [
        {
          text: "合格証の交付前は、政令で定める後の工程の工事ができないから",
          correct: true,
        },
        {
          text: "検査の申請さえすれば、後の工程に進めるから",
          correct: false,
        },
        {
          text: "合格証は、工事の完了後にまとめて交付されるから",
          correct: false,
        },
      ],
      explanation:
        "その通り。政令で定める後の工程は、合格証をもらってからです(18条3項)。",
    },
    {
      segments: [
        "政令で定める規模の工事の許可を受けた者は、",
        "工事の実施の状況を、工事の完了後に1回だけ知事に報告すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "定められた期間ごとに、繰り返し報告しなければならないから",
          correct: true,
        },
        {
          text: "工事の実施の状況は、報告の対象ではないから",
          correct: false,
        },
        {
          text: "報告は、知事から求められた場合にだけすればよいから",
          correct: false,
        },
      ],
      explanation:
        "誤り。工事中も、期間ごとに定期報告をします(19条1項)。",
    },
    {
      segments: [
        "許可を受けた工事主は、許可に係る土地の見やすい場所に、",
        "氏名又は名称などの事項を記載した標識を掲げなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "許可を受けた工事主には、標識を掲げる義務があるから",
          correct: true,
        },
        {
          text: "標識を掲げるのは、工事施行者だけの義務だから",
          correct: false,
        },
        {
          text: "標識は、近隣住民から求められた場合に掲げれば足りるから",
          correct: false,
        },
      ],
      explanation:
        "その通り。現場で、誰の工事かが分かるようにします(49条)。",
    },
  ],
};
