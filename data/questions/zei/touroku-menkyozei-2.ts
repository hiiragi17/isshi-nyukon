import type { Question } from "@/types";

/** q242 土地の売買の登録免許税の軽減と、住宅用家屋の証明書(○1つ) */
export const tourokuMenkyozei2: Question = {
  id: "q242",
  topicId: "q51",
  addedAt: "2026-12-26",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #843)。2026-12-26 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「#845の5問を true」で verified: true にした。人は原文を確認していない。記録は docs/verification/zei-verification.md の q242",
  },
  lawVersion: {
    revisionId: "332AC0000000026_20260401_508AC0000000012",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "税・その他",
  topic: "登録免許税",
  law: "租税特別措置法72条・73条、同法施行令41条・42条",
  scenario:
    "登録免許税の税率の軽減措置に関する次の記述を判定せよ。",
  lesson: [
    "土地の売買による所有権の移転登記は、令和11年3月31日まで税率が1,000分の15(租税特別措置法72条)。",
    "住宅用家屋の移転登記の軽減は、個人が自分で住むために取得し、原則として取得後1年以内に登記を受けることが必要(73条)。",
    "軽減の原因は、売買か競落。証明は、原則として市町村長か特別区の区長がする(施行令41条・42条)。",
  ],
  choices: [
    {
      segments: [
        "土地の売買による所有権の移転の登記で、令和11年3月31日までに受けるものは、",
        "税率が1,000分の15に軽減される。",
      ],
      correct: true,
      reasons: [
        {
          text: "土地の売買の移転登記は、特例で1,000分の15とされているから",
          correct: true,
        },
        {
          text: "土地の売買の移転登記は、特例で非課税とされているから",
          correct: false,
        },
        {
          text: "軽減されるのは、住宅の敷地の場合だけだから",
          correct: false,
        },
      ],
      explanation:
        "その通り。土地の売買は、住宅の敷地でなくても軽減されます(租税特別措置法72条1項)。",
    },
    {
      segments: [
        "住宅用家屋の所有権の移転の登記の税率の軽減は、",
        "取得後3年以内に登記を受ければ適用される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "原則として、取得後1年以内に登記を受けるものに限られるから",
          correct: true,
        },
        {
          text: "登記の時期の制限はなく、いつでも適用されるから",
          correct: false,
        },
        {
          text: "取得後10年以内に登記を受ければよいから",
          correct: false,
        },
      ],
      explanation:
        "誤り。原則として、取得後1年以内の登記に限られます(租税特別措置法73条)。",
    },
    {
      segments: [
        "住宅用家屋の移転の登記の軽減を受けるための家屋の証明は、",
        "家屋の所在地を管轄する登記所の登記官がする。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "証明をするのは、家屋の所在地の市町村長又は特別区の区長とされているから",
          correct: true,
        },
        {
          text: "証明は、都道府県知事がするとされているから",
          correct: false,
        },
        {
          text: "軽減を受けるのに、証明はいらないから",
          correct: false,
        },
      ],
      explanation:
        "誤り。原則として、家屋の所在地の市町村長か特別区の区長が証明します(租税特別措置法施行令41条・42条1項)。",
    },
    {
      segments: [
        "個人が住宅用家屋を取得して自分で住む場合、",
        "相続による所有権の移転の登記にも、この軽減が適用される。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "軽減される取得の原因は、売買と競落に限られるから",
          correct: true,
        },
        {
          text: "軽減される取得の原因は、相続と贈与だけだから",
          correct: false,
        },
        {
          text: "取得の原因を問わず、すべて軽減されるから",
          correct: false,
        },
      ],
      explanation:
        "誤り。軽減されるのは、売買か競落で取得した場合です(租税特別措置法73条・施行令42条3項)。",
    },
  ],
};
