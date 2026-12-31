import type { Question } from "@/types";

/** q599 宅建士の登録の欠格事由(宅建業法18条)。Issue #1196 */
export const takkenshi5: Question = {
  id: "q599",
  topicId: "q16",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q599 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "宅建士の登録の欠格事由",
  law: "宅建業法18条",
  scenario:
    "宅建士の登録に関して、次の記述を判定せよ。",
  lesson: [
    "登録。試験に合格し、実務経験などがある者は、試験を行った知事の登録を受けられる(18条1項)。",
    "欠格。成年者と同一の行為能力がない未成年者、破産して復権していない者、拘禁刑以上の刑の執行後5年未満の者などは登録できない。",
  ],
  choices: [
    {
      segments: [
        "宅建業に係る営業に関し成年者と同一の行為能力を有しない未成年者は、宅建士の登録を受けることができない。",
      ],
      correct: true,
      reasons: [
        { text: "そのような未成年者は登録の欠格事由だから", correct: true },
        { text: "法定代理人の同意があればよいから", correct: false },
        { text: "18歳未満でも登録できるから", correct: false },
      ],
      explanation:
        "その通り(18条1項1号)。",
    },
    {
      segments: [
        "破産手続開始の決定を受けた者は、",
        "復権を得た後も、5年を経過しなければ登録を受けることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "復権を得れば直ちに登録できるから", correct: true },
        { text: "3年で足りるから", correct: false },
        { text: "一生登録できないから", correct: false },
      ],
      explanation:
        "誤り。復権を得れば欠格でなくなります(18条1項2号)。",
    },
    {
      segments: [
        "宅建士の登録を受けようとする者は、",
        "現に住んでいる都道府県の知事に登録を申請しなければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "試験を行った知事の登録を受けるから", correct: true },
        { text: "勤務先の知事だから", correct: false },
        { text: "国土交通大臣だから", correct: false },
      ],
      explanation:
        "誤り。試験を行った都道府県知事の登録です(18条1項)。",
    },
    {
      segments: [
        "傷害罪により罰金の刑に処せられた者は、",
        "刑の執行を終わった後、直ちに登録を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "刑法204条の罰金は5年の欠格だから", correct: true },
        { text: "罰金刑は欠格でないから", correct: false },
        { text: "3年で足りるから", correct: false },
      ],
      explanation:
        "誤り。刑の執行を終わってから5年を経過しなければなりません(18条1項7号)。",
    },
  ],
};
