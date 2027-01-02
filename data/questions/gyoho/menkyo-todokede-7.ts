import type { Question } from "@/types";

/** q792 免許の届出・免許換え(変更・廃業・取引結了)(宅建業法11条)。Issue #1408 */
export const menkyoTodokede7: Question = {
  id: "q792",
  topicId: "q72",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q792 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "免許の届出・免許換え(変更・廃業・取引結了)",
  law: "宅建業法11条",
  scenario:
    "宅地建物取引業者の廃業等の届出に関して判定せよ。",
  lesson: [
    "廃業等の届出は30日以内。死亡の場合は、相続人がその事実を知った日から数える。破産は破産管財人、合併による消滅は消滅した法人の代表役員だった者が届け出る(11条1項)。",
  ],
  choices: [
    {
      segments: [
        "宅地建物取引業者である個人が死亡した場合、その相続人は、死亡の事実を知った日から30日以内に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "死亡の届出は知った日から30日以内だから", correct: true },
        { text: "死亡の日から30日以内だから", correct: false },
        { text: "相続人に届出の義務はないから", correct: false },
      ],
      explanation:
        "相続人は、死亡を知った日から30日以内に届け出ます。根拠: 11条1項1号",
    },
    {
      segments: [
        "法人である宅地建物取引業者が合併により消滅した場合、",
        "存続する法人を代表する役員が、30日以内に届け出なければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "届け出るのは消滅した法人の代表役員だった者だから", correct: true },
        { text: "合併の場合は届出が不要だから", correct: false },
        { text: "存続する法人の清算人が届け出るから", correct: false },
      ],
      explanation:
        "届け出るのは、消滅した法人を代表する役員だった者です。根拠: 11条1項2号",
    },
    {
      segments: [
        "宅地建物取引業者について破産手続開始の決定があった場合、破産管財人は、その日から30日以内に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "破産の届出は破産管財人の義務だから", correct: true },
        { text: "破産した業者本人が届け出るから", correct: false },
        { text: "裁判所が届け出るから", correct: false },
      ],
      explanation:
        "破産の場合は、破産管財人が30日以内に届け出ます。根拠: 11条1項3号",
    },
    {
      segments: [
        "宅地建物取引業を廃止した旨の届出があったときは、免許はその効力を失う。",
      ],
      correct: true,
      reasons: [
        { text: "廃業の届出で免許は失効するから", correct: true },
        { text: "有効期間の満了まで効力が続くから", correct: false },
        { text: "取消処分を受けるまで効力が続くから", correct: false },
      ],
      explanation:
        "廃業の届出をすると、免許は効力を失います。根拠: 11条2項",
    },
  ],
};
