import type { Question } from "@/types";

/** q855 媒介契約(一般・専任・専属専任)(宅建業法34条の2第8項〜第10項)。Issue #1516 */
export const baikaiKeiyaku10: Question = {
  id: "q855",
  topicId: "q14",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の２０問を作って」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q855 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "媒介契約(一般・専任・専属専任)",
  law: "宅建業法34条の2第8項〜第10項",
  scenario:
    "媒介契約を締結した宅地建物取引業者の依頼者への報告に関して判定せよ。",
  lesson: [
    "申込みがあれば遅滞なく報告する。業務の処理状況は、専任媒介で2週間に1回以上、専属専任では1週間に1回以上報告し、これに反する特約は無効(34条の2第8〜10項)。",
  ],
  choices: [
    {
      segments: [
        "一般媒介契約であっても、目的物の売買の申込みがあったときは、遅滞なく、その旨を依頼者に報告しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "申込みの報告は全ての媒介契約に必要だから", correct: true },
        { text: "一般媒介では報告は不要だから", correct: false },
        { text: "報告は専任媒介の場合に限るから", correct: false },
      ],
      explanation:
        "申込みがあったら、どの種類の媒介契約でも遅滞なく報告します。根拠: 34条の2第8項",
    },
    {
      segments: [
        "専任媒介契約を締結した業者は、依頼者に対し、業務の処理状況を2週間に1回以上報告しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "専任媒介の報告は2週間に1回以上だから", correct: true },
        { text: "専任媒介の報告は月に1回でよいから", correct: false },
        { text: "報告は依頼者が求めたときだけだから", correct: false },
      ],
      explanation:
        "専任媒介では、2週間に1回以上、状況を報告します。根拠: 34条の2第9項",
    },
    {
      segments: [
        "専属専任媒介契約を締結した業者は、依頼者に対し、業務の処理状況を",
        "2週間に1回以上報告すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "専属専任の報告は1週間に1回以上だから", correct: true },
        { text: "専属専任は3日に1回以上だから", correct: false },
        { text: "専属専任は毎日報告するから", correct: false },
      ],
      explanation:
        "専属専任媒介では、1週間に1回以上の報告が必要です。根拠: 34条の2第9項",
    },
    {
      segments: [
        "専任媒介契約で、依頼者が承諾して処理状況の報告を月1回とする特約をしても、その特約は無効である。",
      ],
      correct: true,
      reasons: [
        { text: "法定の回数を減らす特約は無効だから", correct: true },
        { text: "依頼者の承諾があれば有効になるから", correct: false },
        { text: "書面の特約なら有効になるから", correct: false },
      ],
      explanation:
        "依頼者が承諾しても、法律より少ない回数にする特約は無効です。根拠: 34条の2第10項",
    },
  ],
};
