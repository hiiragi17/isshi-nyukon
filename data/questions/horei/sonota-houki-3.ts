import type { Question } from "@/types";

/** q464 その他の法令上の制限(許可権者など)(急傾斜地法7条・河川法26条・地すべり等防止法18条・文化財保護法43条)。Issue #1096 */
export const sonotaHouki3: Question = {
  id: "q464",
  topicId: "q133",
  addedAt: "2026-12-30",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-30 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「今日（12/30、日本時間の24時まで）は、q455〜q459（PR #1114）のあとも、返事を待たずに5問ずつ続けて進めてください。各回とも原文を確認して verified: true にし、CodeRabbit と Codex のレビューと CI が通ったら main にマージします。子イシューは #1096 の下に作ってください。24時を過ぎたら新しい5問は始めないでください。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。horei-verification.md q464 参照",
  },
  lawVersion: {
    revisionId: "344AC0000000057_20250601_504AC0000000068",
    verifiedAgainst: "2025-06-01",
    examBasisDate: "2026-04-01",
    driftChecked: "checked",
    note: "e-Gov 法令API v2 に asof=2026-04-01(法令基準日)を指定して取得した版で照合した。版の施行日(2025-06-01)が基準日と一致しないため checked とする。revisionId は急傾斜地法の版。河川法の版は 339AC0000000167_20250601_504AC0000000068。 地すべり等防止法の版は 333AC0000000030_20250601_504AC0000000068。 文化財保護法の版は 325AC0100000214_20250601_504AC0000000068。",
  },
  category: "法令上の制限",
  topic: "その他の法令上の制限(許可権者など)",
  law: "急傾斜地法7条・河川法26条・地すべり等防止法18条・文化財保護法43条",
  scenario:
    "法令上の制限の許可権者について、次の記述を判定せよ。各法の例外にあたる事情はないものとする。",
  lesson: [
    "土砂災害の区域。急傾斜地崩壊危険区域で水の浸透を助長する行為などは、都道府県知事の許可(急傾斜地法7条1項)。地すべり防止区域で地表水の浸透を助長する行為などは、都道府県知事の許可(地すべり等防止法18条1項)。",
    "河川と文化財。河川区域内の土地で工作物を新築・改築・除却するには、河川管理者の許可(河川法26条1項)。重要文化財の現状を変更するには、文化庁長官の許可(文化財保護法43条1項)。",
  ],
  choices: [
    {
      segments: [
        "急傾斜地崩壊危険区域内において、水を放流し、又は停滞させる行為をしようとする者は、都道府県知事の許可を受けなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "この区域の制限行為は、都道府県知事の許可だから", correct: true },
        { text: "この区域の行為は、届出をすれば足りるから", correct: false },
        { text: "この区域の許可権者は、国土交通大臣だから", correct: false },
      ],
      explanation:
        "その通り(急傾斜地法7条1項1号)。",
    },
    {
      segments: [
        "河川区域内の土地において工作物を新築しようとする者は、",
        "市町村長の許可を受けなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "許可をするのは、河川管理者だから", correct: true },
        { text: "河川区域には、工作物の制限がないから", correct: false },
        { text: "必要なのは、警察署長への届出だけだから", correct: false },
      ],
      explanation:
        "誤り。河川管理者です(河川法26条1項)。",
    },
    {
      segments: [
        "地すべり防止区域内において、地表水のしん透を助長する行為をしようとする者は、",
        "国土交通大臣の許可を受けなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "許可をするのは、都道府県知事だから", correct: true },
        { text: "この行為は、許可がいらず自由にできるから", correct: false },
        { text: "許可をするのは、市町村長だから", correct: false },
      ],
      explanation:
        "誤り。都道府県知事です(地すべり等防止法18条1項)。",
    },
    {
      segments: [
        "重要文化財の現状を変更しようとする者は、",
        "都道府県知事の許可を受けなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "許可をするのは、文化庁長官だから", correct: true },
        { text: "重要文化財は、届出だけで変更できるから", correct: false },
        { text: "許可をするのは、所在地の市町村長だから", correct: false },
      ],
      explanation:
        "誤り。文化庁長官です(文化財保護法43条1項)。",
    },
  ],
};
