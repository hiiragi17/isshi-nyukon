import type { Question } from "@/types";

/** q243 譲渡所得の計算(取得費・50万円控除・権利金・住宅ローン控除との併用)(○1つ) */
export const joutoShotoku3: Question = {
  id: "q243",
  topicId: "q52",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #844)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「#845の5問を true」で verified: true にした。人は原文を確認していない。記録は docs/verification/zei-verification.md の q243",
  },
  lawVersion: {
    revisionId: "340AC0000000033_20260401_508AC0000000012",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "税・その他",
  topic: "譲渡所得の特例",
  law: "所得税法33条・38条、同法施行令79条、租税特別措置法31条・41条",
  scenario:
    "個人の所得税に関する次の記述を判定せよ。",
  lesson: [
    "取得費は、原則として、取得に要した金額と設備費・改良費の合計(所得税法38条)。",
    "50万円の特別控除は総合課税の譲渡所得のもの。土地・建物の分離課税では引かない(租税特別措置法31条)。",
    "借地権の権利金が土地の価額の2分の1を超えると、原則として譲渡所得になる(施行令79条)。",
    "入居した年・前の2年・後の3年の譲渡で3,000万円特別控除などを受けると、住宅ローン控除は受けられない(租税特別措置法41条)。",
  ],
  choices: [
    {
      segments: [
        "個人が土地を譲渡した場合の分離課税の長期譲渡所得の金額は、",
        "50万円の特別控除額を控除して計算する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "土地・建物の分離課税では、50万円の特別控除をしないで計算するから",
          correct: true,
        },
        {
          text: "50万円ではなく、100万円を控除するから",
          correct: false,
        },
        {
          text: "特別控除の額は、所有期間の年数で変わるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。土地や建物の分離課税では、50万円の控除は使いません(租税特別措置法31条1項)。",
    },
    {
      segments: [
        "資産の取得費は、別段の定めがあるものを除き、",
        "取得に要した金額と設備費及び改良費の額の合計額である。",
      ],
      correct: true,
      reasons: [
        {
          text: "取得費は、取得の金額に設備費と改良費を加えた額とされているから",
          correct: true,
        },
        {
          text: "取得費は、譲渡した時の時価とされているから",
          correct: false,
        },
        {
          text: "改良費は、取得費に含めないとされているから",
          correct: false,
        },
      ],
      explanation:
        "その通り。買った金額に、後からかけた改良の費用も足します(所得税法38条1項)。",
    },
    {
      segments: [
        "建物全部の所有を目的とする借地権の設定で受ける権利金が、",
        "土地の価額の2分の1を超える場合でも、不動産所得となる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "土地の価額の2分の1を超える権利金は、原則として譲渡所得になるから",
          correct: true,
        },
        {
          text: "権利金は、額にかかわらず一時所得になるから",
          correct: false,
        },
        {
          text: "権利金には、所得税が課されないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。高額な権利金は土地の一部を売ったのに近いので、原則として譲渡所得です(所得税法33条1項・施行令79条1項)。",
    },
    {
      segments: [
        "新居に住み始めた年に、前の自宅の譲渡で居住用財産の3,000万円特別控除を受ける場合でも、",
        "新居について住宅ローン控除を併せて受けることができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "入居した年にその特別控除を受ける場合、住宅ローン控除は適用されないから",
          correct: true,
        },
        {
          text: "住宅ローン控除は、どの特例とも自由に併用できるから",
          correct: false,
        },
        {
          text: "住宅ローン控除が使えないのは、入居の10年後までだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。この2つは一緒には使えません(租税特別措置法41条21項)。",
    },
  ],
};
