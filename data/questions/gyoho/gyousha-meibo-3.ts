import type { Question } from "@/types";

/** q323 名簿の備付けと変更の届出事項(○3つ) */
export const gyoushaMeibo3: Question = {
  id: "q323",
  topicId: "q74",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #943)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにして」で verified: true にした。人は原文を確認していない。記録は docs/verification/gyoho-verification.md の q323",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "宅建業法",
  topic: "宅建業者名簿と変更の届出",
  law: "宅建業法4条・8条・9条",
  scenario: "宅地建物取引業者名簿と変更の届出に関する次の記述を、宅地建物取引業法に基づいて判定せよ。",
  lesson: [
    "名簿は、国土交通省と都道府県に備える。",
    "知事の名簿には、その知事の免許業者のほか、都道府県内に主たる事務所がある大臣免許業者も登載する。",
    "商号・名称、役員や政令で定める使用人の氏名、事務所の名称・所在地、専任の宅建士の氏名の変更は、30日以内に届け出る。",
  ],
  choices: [
    {
      segments: [
        "法人である宅地建物取引業者は、役員の氏名に変更があった場合には、",
        "30日以内に、免許を受けた国土交通大臣又は都道府県知事に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "役員の氏名の変更は、30日以内の届出が必要だから",
          correct: true,
        },
        {
          text: "役員の氏名は、届出が必要な事項ではないから",
          correct: false,
        },
        {
          text: "役員の変更は、免許の更新の時にまとめて届け出れば足りるから",
          correct: false,
        },
      ],
      explanation:
        "その通り(9条1項・4条1項2号)。",
    },
    {
      segments: [
        "宅地建物取引業者は、事務所の名称及び所在地に変更があった場合には、",
        "30日以内に、その旨の届出をしなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "事務所の名称と所在地は、変更の届出事項だから",
          correct: true,
        },
        {
          text: "届け出るのは、主たる事務所の所在地が変わった場合だけだから",
          correct: false,
        },
        {
          text: "事務所の名称の変更は、届出が不要だから",
          correct: false,
        },
      ],
      explanation:
        "その通り(9条1項・4条1項4号)。",
    },
    {
      segments: [
        "都道府県知事は、国土交通大臣の免許を受けた業者で当該都道府県の区域内に主たる事務所を有するものについても、",
        "宅地建物取引業者名簿に所定の事項を登載しなければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "都道府県内に主たる事務所がある大臣免許業者も、知事の名簿に載るから",
          correct: true,
        },
        {
          text: "知事の名簿に載るのは、知事の免許を受けた業者だけだから",
          correct: false,
        },
        {
          text: "大臣免許業者は、国土交通省の名簿にだけ載るから",
          correct: false,
        },
      ],
      explanation:
        "その通り(8条2項)。",
    },
    {
      segments: [
        "法人である宅地建物取引業者は、政令で定める使用人の氏名に変更があっても、",
        "届出をする必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "政令で定める使用人の氏名も、変更の届出事項だから",
          correct: true,
        },
        {
          text: "使用人の氏名は、名簿にも届出にも関係がないから",
          correct: false,
        },
        {
          text: "届出が必要なのは、代表者の氏名の変更だけだから",
          correct: false,
        },
      ],
      explanation:
        "誤り。30日以内の届出が必要です(9条1項・4条1項2号)。",
    },
  ],
};
