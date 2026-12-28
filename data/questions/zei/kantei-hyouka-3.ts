import type { Question } from "@/types";

/** q240 鑑定評価の手法と賃料(減価修正・継続賃料・未竣工建物)(○1つ) */
export const kanteiHyouka3: Question = {
  id: "q240",
  topicId: "q53",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #841)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「#845の5問を true」で verified: true にした。人は原文を確認していない。記録は docs/verification/zei-verification.md の q240",
  },
  lawVersion: {
    verifiedAgainst: "2014-05-01",
    driftChecked: "unchecked",
    note: "不動産鑑定評価基準は最終改正が平成26年5月1日の版(国交省 PDF)で照合した。基準日まで改正がないことは確かめていないので unchecked。",
  },
  category: "税・その他",
  topic: "不動産鑑定評価",
  law: "不動産鑑定評価基準 総論第5章・第7章",
  scenario:
    "不動産鑑定評価基準に関する次の記述を判定せよ。",
  lesson: [
    "減価の要因は、物理的要因・機能的要因・経済的要因の3つ。減価額は「耐用年数に基づく方法」と「観察減価法」を併用して求める。",
    "新しい賃貸借の賃料は正常賃料・限定賃料。続いている賃貸借の賃料は継続賃料。",
    "工事が終わっていない土地や建物も、一定の要件があれば、完了を前提に鑑定評価できる(未竣工建物等鑑定評価)。",
  ],
  choices: [
    {
      segments: [
        "原価法の減価修正における減価の要因は、",
        "物理的要因、機能的要因及び経済的要因に分けられる。",
      ],
      correct: true,
      reasons: [
        {
          text: "基準は、減価の要因をこの3つに分けているから",
          correct: true,
        },
        {
          text: "減価の要因は、物理的要因だけだから",
          correct: false,
        },
        {
          text: "減価の要因は、法的要因と税務上の要因に分けられるから",
          correct: false,
        },
      ],
      explanation:
        "その通り。傷み・使いにくさ・周りの環境の3つの面から見ます(基準 総論第7章)。",
    },
    {
      segments: [
        "賃料の鑑定評価において、",
        "継続賃料とは、新たな賃貸借等の契約において成立するであろう経済価値を表示する賃料をいう。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "継続賃料は、賃貸借等が続いている特定の当事者の間の賃料だから",
          correct: true,
        },
        {
          text: "継続賃料は、新規の賃貸借の賃料のうち、条件つきのものだから",
          correct: false,
        },
        {
          text: "継続賃料は、売買を前提にした賃料だから",
          correct: false,
        },
      ],
      explanation:
        "誤り。継続賃料は、続いている契約の当事者間の賃料です。新しい契約の賃料ではありません(基準 総論第5章)。",
    },
    {
      segments: [
        "減価額を求める方法には、耐用年数に基づく方法と観察減価法があり、",
        "どちらか一方を選んで適用すれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "2つの方法は、併用するものとされているから",
          correct: true,
        },
        {
          text: "観察減価法は、使ってはならないとされているから",
          correct: false,
        },
        {
          text: "耐用年数に基づく方法は、土地にしか使えないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。2つの方法は併用します(基準 総論第7章)。",
    },
    {
      segments: [
        "造成に関する工事が完了していない土地は、",
        "工事の完了を前提として鑑定評価の対象とすることができない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "完了を前提とした鑑定評価(未竣工建物等鑑定評価)が、認められているから",
          correct: true,
        },
        {
          text: "工事中の土地は、そもそも不動産ではないから",
          correct: false,
        },
        {
          text: "完了を前提とする鑑定評価は、国の機関だけが行えるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。一定の要件を満たせば、完了を前提に鑑定評価できます(基準 総論第5章)。",
    },
  ],
};
