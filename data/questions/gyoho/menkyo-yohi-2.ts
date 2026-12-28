import type { Question } from "@/types";

/** q308 宅建業の意味と免許の区分・有効期間(○3つ) */
export const menkyoYohi2: Question = {
  id: "q308",
  topicId: "q65",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #924)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにしていい」で verified: true にした。人は原文を確認していない。記録は docs/verification/gyoho-verification.md の q308",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "宅建業法",
  topic: "宅建業の意味・免許の要否",
  law: "宅建業法2条・3条",
  scenario: "宅地建物取引業の意味と免許に関する次の記述を判定せよ。",
  lesson: [
    "宅建業は、宅地建物の売買・交換と、売買・交換・貸借の代理・媒介を業として行うもの。自分の物件を自分で貸すのは含まれない。",
    "事務所が2以上の都道府県にあれば国土交通大臣、1つの都道府県内だけなら知事の免許。",
    "免許の有効期間は5年。満了の日までに更新申請の処分がないときは、処分があるまで従前の免許が有効。",
  ],
  choices: [
    {
      segments: [
        "二以上の都道府県の区域内に事務所を設置して宅地建物取引業を営もうとする者は、",
        "国土交通大臣の免許を受けなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "事務所が2以上の都道府県にある場合は、大臣免許だから",
          correct: true,
        },
        {
          text: "事務所のある都道府県の知事の免許を、それぞれ受けるから",
          correct: false,
        },
        {
          text: "本店のある都道府県の知事の免許で足りるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(3条1項)。",
    },
    {
      segments: [
        "宅地又は建物の貸借の媒介をする行為を業として行うことは、",
        "宅地建物取引業に該当する。",
      ],
      correct: true,
      reasons: [
        {
          text: "貸借の媒介を業として行うことは、宅建業に含まれるから",
          correct: true,
        },
        {
          text: "宅建業に含まれるのは、売買と交換だけだから",
          correct: false,
        },
        {
          text: "貸借に関する行為は、すべて宅建業ではないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(2条2号)。",
    },
    {
      segments: [
        "免許の更新の申請があった場合において、有効期間の満了の日までに処分がなされないときは、",
        "従前の免許は、有効期間の満了後も、処分がなされるまでの間は、なお効力を有する。",
      ],
      correct: true,
      reasons: [
        {
          text: "処分がなされるまで、従前の免許は効力を持つと定められているから",
          correct: true,
        },
        {
          text: "満了の日が来れば、免許は当然に失効するから",
          correct: false,
        },
        {
          text: "処分がないときは、自動的に更新されたことになるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(3条4項)。",
    },
    {
      segments: [
        "自己の所有する建物を、不特定多数の者に反復して賃貸する行為は、",
        "宅地建物取引業に該当する。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "自ら当事者として貸借する行為は、宅建業の定義に含まれないから",
          correct: true,
        },
        {
          text: "反復して不特定多数に貸すので、宅建業に当たるから",
          correct: false,
        },
        {
          text: "建物の貸借は、戸数が多ければ宅建業に当たるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。自ら貸借は宅建業ではありません(2条2号)。",
    },
  ],
};
