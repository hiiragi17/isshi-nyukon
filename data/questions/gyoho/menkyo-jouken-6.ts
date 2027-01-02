import type { Question } from "@/types";

/** q816 免許の条件と更新(宅建業法3条・3条の2)。Issue #1408 */
export const menkyoJouken6: Question = {
  id: "q816",
  topicId: "q297",
  addedAt: "2027-01-02",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2027-01-02 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「レビュー通ってるのならマージして次進んで」(2027-01-02)。verified は、これまでの追加と同じ扱い(それまでの指示「毎回trueでいい」)で true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q816 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "免許の条件と更新",
  law: "宅建業法3条・3条の2",
  scenario:
    "宅地建物取引業の免許の条件と更新に関して判定せよ。",
  lesson: [
    "免許の有効期間は5年。更新の申請をして満了日までに処分がないときは、処分があるまで従前の免許が有効。条件は必要最小限度で、不当な義務を課してはならない(3条・3条の2)。",
  ],
  choices: [
    {
      segments: [
        "都道府県知事は、自らがした宅地建物取引業の免許に条件を付し、及びこれを変更することができる。",
      ],
      correct: true,
      reasons: [
        { text: "知事も免許権者として条件を付せるから", correct: true },
        { text: "条件を付せるのは国土交通大臣だけだから", correct: false },
        { text: "付した条件は変更できないから", correct: false },
      ],
      explanation:
        "免許権者は、条件を付けることも変えることもできます。根拠: 3条の2第1項",
    },
    {
      segments: [
        "二以上の都道府県の区域内に事務所を設置して宅地建物取引業を営もうとする者は、国土交通大臣の免許を受けなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "2以上の都道府県なら大臣免許だから", correct: true },
        { text: "主たる事務所の知事の免許でよいから", correct: false },
        { text: "各都道府県の知事の免許が必要だから", correct: false },
      ],
      explanation:
        "事務所が2つ以上の都道府県にあれば、大臣免許です。根拠: 3条1項",
    },
    {
      segments: [
        "免許の更新の申請があった場合で、有効期間の満了の日までに処分がされないときは、従前の免許は、処分がされるまでの間はなお効力を有する。",
      ],
      correct: true,
      reasons: [
        { text: "処分があるまで従前の免許が有効だから", correct: true },
        { text: "満了日で免許は失効するから", correct: false },
        { text: "満了後30日に限り有効だから", correct: false },
      ],
      explanation:
        "更新の処分が遅れても、処分があるまで免許は有効です。根拠: 3条4項",
    },
    {
      segments: [
        "免許の有効期間の満了後引き続き宅地建物取引業を営もうとする者は、",
        "免許の更新を受ける必要はなく、届出をすれば足りる。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "引き続き営むには免許の更新を受けるから", correct: true },
        { text: "更新は大臣免許だけに必要だから", correct: false },
        { text: "自動的に更新されるから", correct: false },
      ],
      explanation:
        "続けて営業するには、免許の更新が必要です。根拠: 3条3項",
    },
  ],
};
