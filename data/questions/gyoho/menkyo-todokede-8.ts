import type { Question } from "@/types";

/** q839 免許の届出・免許換え(変更・廃業・取引結了)(宅建業法4条1項・9条)。Issue #1516 */
export const menkyoTodokede8: Question = {
  id: "q839",
  topicId: "q72",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q839 参照",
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
  law: "宅建業法4条1項・9条",
  scenario:
    "甲県知事の免許を受けた宅地建物取引業者Aの変更の届出に関して判定せよ。",
  lesson: [
    "商号、役員や政令で定める使用人の氏名、事務所の名称と所在地、事務所ごとの専任の宅建士の氏名が変わったら、30日以内に届け出る(9条・4条1項)。",
  ],
  choices: [
    {
      segments: [
        "Aの事務所に置かれる専任の宅地建物取引士の氏名に変更があったときは、Aは、30日以内に、甲県知事に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "専任の宅建士の氏名は届出事項だから", correct: true },
        { text: "宅建士本人の変更の登録で足りるから", correct: false },
        { text: "届出は次の免許更新の時でよいから", correct: false },
      ],
      explanation:
        "専任の宅建士が変われば、30日以内に届け出ます。根拠: 9条・4条1項5号",
    },
    {
      segments: [
        "Aが事務所を甲県内の別の場所に移転したときは、Aは、30日以内に、甲県知事に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "事務所の所在地は届出事項だから", correct: true },
        { text: "同じ県内の移転は届出が不要だから", correct: false },
        { text: "県内の移転は免許換えになるから", correct: false },
      ],
      explanation:
        "事務所の所在地が変われば、30日以内に届け出ます。根拠: 9条・4条1項4号",
    },
    {
      segments: [
        "Aの政令で定める使用人の氏名に変更があったときは、Aは、30日以内に、甲県知事に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "政令で定める使用人の氏名は届出事項だから", correct: true },
        { text: "使用人の変更は届出事項でないから", correct: false },
        { text: "役員が変わるときだけ届け出るから", correct: false },
      ],
      explanation:
        "政令で定める使用人が変われば、30日以内に届け出ます。根拠: 9条・4条1項2号・3号",
    },
    {
      segments: [
        "Aの事務所の従業者で専任でない宅地建物取引士の氏名に変更があったときも、",
        "Aは、30日以内に、甲県知事に届け出なければならない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "届出事項は専任の宅建士の氏名だから", correct: true },
        { text: "専任でない宅建士は届出期限が異なるから", correct: false },
        { text: "専任でない者は保証協会に届け出るから", correct: false },
      ],
      explanation:
        "専任でない宅建士の氏名は、業者の届出事項ではありません。根拠: 9条・4条1項5号",
    },
  ],
};
