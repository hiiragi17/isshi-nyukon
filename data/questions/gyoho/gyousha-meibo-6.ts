import type { Question } from "@/types";

/** q607 宅建業者名簿(登載事項と閲覧・変更届)(宅建業法8条・9条・10条)。Issue #1196 */
export const gyoushaMeibo6: Question = {
  id: "q607",
  topicId: "q74",
  addedAt: "2026-12-31",
  verified: true,
  source: {
    level: "primary",
    answerLevel: "primary",
    note: "2026-12-31 に AI が e-Gov 法令API v2(asof=2026-04-01)から取得した原文と4肢・理由・解説・レッスンを見比べた。hiiragi17 の指示「どんどん進めて」、依頼文「q475 以降を5問ずつ続けて追加してください。日本時間 2026-12-31 の24時まで。各回、これまでと同じく原文と照合して verified: true にし、CI とレビューが通ったら main にマージしてください（照合が AI のみなら、そう記録してください）。」(別セッションから Allow で送付)で verified を true にした。確認したのは AI のみで、人は原文を確認していない。gyoho-verification.md q607 参照",
  },
  lawVersion: {
    revisionId: "327AC1000000176_20260401_507AC0000000068",
    verifiedAgainst: "2026-04-01",
    examBasisDate: "2026-04-01",
    driftChecked: "not_required",
    note: "照合に用いた版の施行日(令和8年4月1日)が試験の法令基準日(2026-04-01)と一致する。",
  },
  category: "宅建業法",
  topic: "宅建業者名簿(登載事項と閲覧・変更届)",
  law: "宅建業法8条・9条・10条",
  scenario:
    "宅地建物取引業者名簿に関して、次の記述を判定せよ。",
  lesson: [
    "名簿。国土交通省と都道府県に備える。免許証番号と免許の年月日、申請書の事項(専任の宅建士の氏名を除く)、65条の処分の年月日と内容などを登載する(8条)。",
    "変更と閲覧。申請書の一定の事項に変更があれば30日以内に届け出る(9条)。名簿などは一般の閲覧に供する(10条)。",
  ],
  choices: [
    {
      segments: [
        "知事は、宅建業者名簿に、自らの免許を受けた業者のほか、大臣の免許を受けた業者で当該県内に主たる事務所を有するものも登載しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "主たる事務所がある大臣免許業者も登載するから", correct: true },
        { text: "大臣免許は国だけが管理するから", correct: false },
        { text: "従たる事務所があれば登載するから", correct: false },
      ],
      explanation:
        "その通り(8条2項)。",
    },
    {
      segments: [
        "免許権者は、宅建業者名簿を、一般の閲覧に供しなければならない。",
      ],
      correct: true,
      reasons: [
        { text: "名簿は閲覧させる義務があるから", correct: true },
        { text: "閲覧させてはならないから", correct: false },
        { text: "業者の同意が要るから", correct: false },
      ],
      explanation:
        "その通り(10条)。",
    },
    {
      segments: [
        "宅建業者は、政令で定める使用人の氏名に変更があった場合、30日以内に届け出なければならない。",
      ],
      correct: true,
      reasons: [
        { text: "使用人の氏名も届出事項だから", correct: true },
        { text: "届出は不要だから", correct: false },
        { text: "2週間以内だから", correct: false },
      ],
      explanation:
        "その通り(9条・4条1項3号)。",
    },
    {
      segments: [
        "宅建業者は、事務所の専任の宅地建物取引士の氏名に変更があっても、",
        "宅建業者名簿の登載事項ではないので、届出の必要はない。",
      ],
      correct: false,
      wrongIndex: 1,
      reasons: [
        { text: "専任の宅建士の氏名も届出事項だから", correct: true },
        { text: "宅建士は別の名簿に登録するから", correct: false },
        { text: "届出は宅建士本人がするから", correct: false },
      ],
      explanation:
        "誤り。専任の宅建士の氏名は名簿には載りませんが、変更の届出は必要です(8条2項2号・9条)。",
    },
  ],
};
