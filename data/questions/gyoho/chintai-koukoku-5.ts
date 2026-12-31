import type { Question } from "@/types";

/** q596 賃貸の広告と注文(取引態様・誇大広告)(宅建業法32条・34条)。Issue #1196 */
export const chintaiKoukoku5: Question = {
  id: "q596",
  topicId: "q11",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q596 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "賃貸の広告と注文(取引態様・誇大広告)",
  law: "宅建業法32条・34条",
  scenario:
    "宅建業者Aが建物の貸借の代理又は媒介をする場合に関して、次の記述を判定せよ。",
  lesson: [
    "取引態様。広告をするときは、代理か媒介かの別を明示する。注文を受けたときも、遅滞なく明らかにする(34条)。",
    "誇大広告。借賃の額や支払方法などについて、著しく事実に相違する表示や、実際より著しく有利と誤認させる表示はできない(32条)。",
  ],
  choices: [
    {
      segments: [
        "同じ賃貸物件の広告を数回に分けてする場合、Aは、その都度、取引態様の別を明示しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "広告をするたびに明示義務があるから", correct: true },
        { text: "初回だけでよいから", correct: false },
        { text: "同じ物件なら省略できるから", correct: false },
      ],
      explanation:
        "その通り(34条1項)。",
    },
    {
      segments: [
        "広告に取引態様の別を表示していれば、",
        "Aは、注文を受けたときに改めて明らかにする必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "注文を受けたときも明らかにするから", correct: true },
        { text: "広告で足りるから", correct: false },
        { text: "口頭で聞かれたときだけだから", correct: false },
      ],
      explanation:
        "誤り。注文を受けたら遅滞なく明らかにします(34条2項)。",
    },
    {
      segments: [
        "広告の借賃を実際より著しく低く表示すれば、実際に取引が成立しなくても、誇大広告の禁止に違反する。",
      ],
      correct: true,
      reasons: [
        { text: "表示そのものが禁じられているから", correct: true },
        { text: "損害が出なければ違反でないから", correct: false },
        { text: "成約しなければ違反でないから", correct: false },
      ],
      explanation:
        "その通り(32条)。",
    },
    {
      segments: [
        "Aは、媒介による貸借の広告で、敷金などの借賃の支払方法について、実際より著しく有利であると人を誤認させる表示をしてはならない。",
      ],
      correct: true,
      reasons: [
        { text: "対価の額や支払方法も対象だから", correct: true },
        { text: "支払方法は対象外だから", correct: false },
        { text: "敷金は広告の対象外だから", correct: false },
      ],
      explanation:
        "その通り(32条)。",
    },
  ],
};
