import type { Question } from "@/types";

/** q598 免許の欠格事由(役員・未成年者・暴力団員等)(宅建業法5条)。Issue #1196 */
export const menkyo5: Question = {
  id: "q598",
  topicId: "q15",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q598 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "免許の欠格事由(役員・未成年者・暴力団員等)",
  law: "宅建業法5条",
  scenario:
    "宅建業の免許の基準に関して、次の記述を判定せよ。",
  lesson: [
    "役員と使用人。法人の役員や政令で定める使用人に欠格事由(1号〜10号)の者がいれば、法人も免許を受けられない(5条1項12号)。",
    "未成年者と暴力団員等。成年者と同一の行為能力がない未成年者は法定代理人に欠格事由があると不可(11号)。暴力団員等が事業活動を支配する者も不可(14号)。",
  ],
  choices: [
    {
      segments: [
        "法人の役員のうちに、拘禁刑に処せられ、その刑の執行を終わった日から5年を経過しない者がいる場合、その法人は免許を受けることができない。",
      ],
      correct: true,
      reasons: [
        { text: "役員の欠格事由は法人にも及ぶから", correct: true },
        { text: "法人自身に刑がなければ受けられるから", correct: false },
        { text: "役員を解任すれば後でも同じだから", correct: false },
      ],
      explanation:
        "その通り(5条1項12号・5号)。",
    },
    {
      segments: [
        "暴力団員等がその事業活動を支配する者は、免許を受けることができない。",
      ],
      correct: true,
      reasons: [
        { text: "暴力団員等の支配は欠格事由だから", correct: true },
        { text: "役員でなければ問題ないから", correct: false },
        { text: "届出をすれば受けられるから", correct: false },
      ],
      explanation:
        "その通り(5条1項14号)。",
    },
    {
      segments: [
        "免許の申請前5年以内に宅建業に関し不正又は著しく不当な行為をした者は、",
        "刑に処せられていなければ、免許を受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "刑の有無に関係なく欠格だから", correct: true },
        { text: "刑がなければ欠格でないから", correct: false },
        { text: "反省していればよいから", correct: false },
      ],
      explanation:
        "誤り。刑の有無を問わず欠格です(5条1項8号)。",
    },
    {
      segments: [
        "免許申請書の重要な事項について虚偽の記載があるときは、国土交通大臣又は都道府県知事は、免許をしてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "重要な事項の虚偽記載も免許拒否事由だから", correct: true },
        { text: "訂正させて免許するから", correct: false },
        { text: "罰則があるだけだから", correct: false },
      ],
      explanation:
        "その通り(5条1項柱書)。",
    },
  ],
};
