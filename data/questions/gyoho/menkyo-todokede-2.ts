import type { Question } from "@/types";

/** q317 免許換えと廃業等の届出者(○3つ) */
export const menkyoTodokede2: Question = {
  id: "q317",
  topicId: "q72",
  addedAt: "2026-12-28",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "新規追加(Issue #935)。2026-12-27 に AI が一次ソースの原文を取得して肢・理由・解説・lesson を2回突き合わせ、hiiragi17 の指示「確認してtrueにしていい」で verified: true にした。人は原文を確認していない。記録は docs/verification/gyoho-verification.md の q317",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    examBasisDate: "2026-04-01",
    verifiedAgainst: "2026-04-01",
    driftChecked: "not_required",
  },
  category: "宅建業法",
  topic: "免許の届出・免許換え(変更・廃業・取引結了)",
  law: "宅建業法7条・11条",
  scenario: "宅地建物取引業の免許換えと廃業等の届出に関する次の記述を判定せよ。",
  lesson: [
    "事務所の置き方が変わって新しい免許を受けたときは、従前の免許は効力を失う。",
    "死亡は相続人、合併消滅は消滅した法人の代表役員だった者、破産は破産管財人、解散は清算人、廃止は本人又は代表役員が届け出る。",
    "届出は30日以内。死亡の場合は、事実を知った日から数える。",
  ],
  choices: [
    {
      segments: [
        "甲県知事の免許を受けた者が、二以上の都道府県に事務所を有することとなり、国土交通大臣の免許を受けたときは、",
        "甲県知事の免許は、その効力を失う。",
      ],
      correct: true,
      reasons: [
        {
          text: "新しい免許を受けたときは、従前の免許が失効するから",
          correct: true,
        },
        {
          text: "従前の知事免許は、大臣免許と併せて有効だから",
          correct: false,
        },
        {
          text: "従前の免許は、有効期間の満了まで効力が残るから",
          correct: false,
        },
      ],
      explanation:
        "その通り(7条1項3号)。",
    },
    {
      segments: [
        "国土交通大臣の免許を受けた者が、一の都道府県の区域内にのみ事務所を有することとなり、知事の免許を受けたときは、",
        "大臣の免許は、その効力を失う。",
      ],
      correct: true,
      reasons: [
        {
          text: "知事免許を受けたときは、大臣免許が失効するから",
          correct: true,
        },
        {
          text: "大臣免許は、知事免許より優先して残るから",
          correct: false,
        },
        {
          text: "事務所が減っても、免許換えの対象にならないから",
          correct: false,
        },
      ],
      explanation:
        "その通り(7条1項1号)。",
    },
    {
      segments: [
        "宅地建物取引業者である法人が合併により消滅した場合には、",
        "その法人を代表する役員であった者が、30日以内に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        {
          text: "合併消滅の届出者は、消滅した法人の代表役員だった者だから",
          correct: true,
        },
        {
          text: "届け出るのは、合併後に存続する法人の代表者だから",
          correct: false,
        },
        {
          text: "合併の場合は、届出が不要だから",
          correct: false,
        },
      ],
      explanation:
        "その通り(11条1項2号)。",
    },
    {
      segments: [
        "宅地建物取引業者について破産手続開始の決定があった場合には、",
        "その業者を代表する役員が、その日から30日以内に届け出なければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        {
          text: "破産の場合の届出者は、破産管財人だから",
          correct: true,
        },
        {
          text: "破産の場合も、代表役員が届け出るから",
          correct: false,
        },
        {
          text: "破産の場合は、裁判所が届け出るから",
          correct: false,
        },
      ],
      explanation:
        "誤り。破産管財人が届け出ます(11条1項3号)。",
    },
  ],
};
