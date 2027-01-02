import type { Question } from "@/types";

/** q853 免許の届出・免許換え(変更・廃業・取引結了)(宅建業法7条・76条)。Issue #1516 */
export const menkyoTodokede9: Question = {
  id: "q853",
  topicId: "q72",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次の２０問を作って」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q853 参照",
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
  law: "宅建業法7条・76条",
  scenario:
    "宅地建物取引業の免許換えと免許の失効後の取引に関して判定せよ。",
  lesson: [
    "事務所の所在の変化で免許権者が変わるときは免許換えをする。新しい免許を受けると従前の免許は失効する。失効後も、締結済みの契約を結了する範囲では業者とみなされる(7条・76条)。",
  ],
  choices: [
    {
      segments: [
        "甲県知事の免許を受けた業者が、甲県内の事務所を廃止して乙県内にのみ事務所を設置し、乙県知事の免許を受けたときは、甲県知事の免許は効力を失う。",
      ],
      correct: true,
      reasons: [
        { text: "新しい免許を受けると従前の免許は失効するから", correct: true },
        { text: "従前の免許は満了まで併存するから", correct: false },
        { text: "従前の免許は届出まで有効だから", correct: false },
      ],
      explanation:
        "新しい免許を受けると、前の免許は効力を失います。根拠: 7条1項2号",
    },
    {
      segments: [
        "国土交通大臣の免許を受けた業者が、一の都道府県の区域内にのみ事務所を有することになって当該知事の免許を受けたときは、大臣の免許は効力を失う。",
      ],
      correct: true,
      reasons: [
        { text: "大臣から知事への免許換えでも失効するから", correct: true },
        { text: "大臣免許は知事免許より優先して残るから", correct: false },
        { text: "大臣への返納を終えるまで失効しないから", correct: false },
      ],
      explanation:
        "大臣免許から知事免許に換えたときも、前の免許は失効します。根拠: 7条1項1号",
    },
    {
      segments: [
        "免許の有効期間が満了した業者は、その締結した契約に基づく取引を結了する目的の範囲内では、なお宅地建物取引業者とみなされる。",
      ],
      correct: true,
      reasons: [
        { text: "結了の範囲では業者とみなされるから", correct: true },
        { text: "満了後は一切の取引ができないから", correct: false },
        { text: "結了には新しい免許が必要だから", correct: false },
      ],
      explanation:
        "締結済みの取引を終わらせる範囲では、業者とみなされます。根拠: 76条",
    },
    {
      segments: [
        "免許の有効期間が満了した業者は、満了前に締結していなかった新たな売買契約についても、",
        "結了のためとして締結することができる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "みなされるのは締結済みの取引の結了だけだから", correct: true },
        { text: "満了後でも3か月は新規契約ができるから", correct: false },
        { text: "新規契約は知事に届け出れば可能だから", correct: false },
      ],
      explanation:
        "業者とみなされるのは、締結済みの契約を結了する範囲だけです。根拠: 76条",
    },
  ],
};
